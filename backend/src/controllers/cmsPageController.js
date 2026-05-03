const CmsPage = require('../models/CmsPage');
const { v4: uuidv4 } = require('uuid');
const Storage = require("../helpers/storage.js");
const { pagedetail } = require('./PageSectionListController');


exports.create = async (req, res) => {
  try {
      const { page,section,tag, title, content,seo, button1_text,button1_url, status,order } = req.body;

      let data = {
          page_id: page,
          section_id: section,
          tag: tag || "",
          title,
          content,
          status: status,
          order: order || 0,
      };

      if (seo) {
          try {
              data.seo = typeof seo === "string" ? JSON.parse(seo) : seo;
          } catch (err) {
              return res.status(400).json({ message: "Invalid SEO format. Ensure it's a valid JSON object." });
          }
      }

      if (button1_text || button1_url) {
          data.button1 = {
              text: button1_text || "",
              url: button1_url || "",
          };
      }

      if (req.files?.image?.[0]?.filename) data.image = req.files.image[0].filename;
      if (req.files?.video?.[0]?.filename) data.video = req.files?.video?.[0]?.filename;

      data.slug = uuidv4();

      data.createdBy = req.admin_id;
      data.updatedBy = req.admin_id;

      const newCmsPage = new CmsPage(data);

      const result = await newCmsPage.save();

      return res.successInsert(result);
  } catch (error) {
      console.error("Error creating CMS Page:", error);
      return res.someThingWentWrong(error);
  }
};

exports.update = async (req, res) => {
  try {
      // Fetch the CMS page by ID
      const cmsPage = await CmsPage.findById(req.params.id);
      if (!cmsPage) return res.noRecords(); // Ensure the page exists

        let data = req.body;
        delete data.image;

        if (req.files?.image?.[0]?.filename) {
            Storage.deleteFile(cmsPage?.image);
            data.image = req.files?.image?.[0]?.filename;
        }
        if (req.files?.video?.[0]?.filename) {
            Storage.deleteFile(`${cmsPage?.video}`);
            data.video = req.files?.video?.[0]?.filename;
        }
        
        if (cmsPage.title !== data.title) {
            data.slug = uuidv4();
        }

        if (data.page) {
            data.page_id = data.page;  // Update page ID
        }
        if (data.section) {
            data.section_id = data.section;  // Update section ID
        }

      // Handle the SEO field
      if (data.seo) {
          try {
              data.seo = typeof data.seo === "string" ? JSON.parse(data.seo) : data.seo;
          } catch (err) {
              return res.status(400).json({ message: "Invalid SEO format. Ensure it's a valid JSON object." });
          }
      }

      // Handle button1 field
      if (data.button1) {
          try {
              data.button1 = typeof data.button1 === "string" ? JSON.parse(data.button1) : data.button1;
          } catch (err) {
              return res.status(400).json({ message: "Invalid button1 format. Ensure it's a valid JSON object." });
          }
      }

      
      if (data.order)data.order = data.order;

      data.updatedBy = req.admin_id;
      const result = await CmsPage.updateOne({ _id: req.params.id }, data);

      return res.successUpdate(result);
  } catch (error) {
      return res.someThingWentWrong(error);
  }
};

exports.list = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'order', orderDirection = 1 } = req.query;

        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        const searchFilter = {};
        searchFilter["$and"] = [{ deletedAt: null }];
       
        if (query) {
            searchFilter["$or"] = [];
            searchFilter["$or"].push(
                { title: { $regex: query, $options: 'i' } },
                { content: { $regex: query, $options: 'i' } }
            );
        }

        const totalCount = await CmsPage.countDocuments(searchFilter);

        const cmsPage = await CmsPage.find(searchFilter).populate('page_id').populate('section_id')
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(cmsPage, totalCount, limit, pageNo);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
};

exports.getPage = async (req, res) => {
    try {
        const { slug ,id} = req.params;
        const where = { deletedAt: null, ...(id ? { _id: id } : { slug }) };
        const cmsPage = await CmsPage.findOne(where);
        if (!cmsPage) {
            return res.noRecords();
        }
        return res.success(cmsPage);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.getCmsPage = async (req, res) => {
    try {
        const { page, section } = req.params;
        const { orderBy = 'order', orderDirection = 1 } = req.query;
        const sortOrder = orderDirection === '1' ? 1 : -1;
        let criteria = {deletedAt: null,status: true,'PageList.slug': page};
        if (section) {
            criteria['SectionList.uniqKey'] = section;
        }
        
        let params = { order: orderBy, dir: sortOrder};

        const cmsAggregate = getcmsAggregate(criteria,params);
        const cms_page = await CmsPage.aggregate(cmsAggregate);

        if (!cms_page || cms_page.length === 0) {
            return res.noRecords();
        }
        return res.success(cms_page);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

function getcmsAggregate(criteria, params) {
    return[
        {
          $lookup: {
            from: 'pagelists', 
            localField: 'page_id', 
            foreignField: '_id',  
            as: 'PageList',
          },
        },
        {$unwind: '$PageList'},
        {
          $lookup: {
            from: 'sectionlists',  
            localField: 'section_id',
            foreignField: '_id',
            as: 'SectionList',
          },
        },
        {$unwind: '$SectionList'},
        {
          $project: {
            page_id:1,
            section_id:1,
            slug:1,
            title:1,
            content:1,
            seo:1,
            image:1,
            order:1,
            status:1,
            deletedAt:1,
            createdBy:1,
            createdAt:1,
            PageList: { slug: 1, name: 1 }, 
            SectionList: { uniqKey: 1, name: 1 },  
          },
        },
        { $match: criteria },
        {
            $sort: {
                [params.order]: params.dir,
            },
        },
      ]
}
