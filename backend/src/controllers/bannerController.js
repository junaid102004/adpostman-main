
const { convertToSlug } = require('../helpers/string');
const Banner = require('../models/Banner');
const Storage = require('../helpers/storage.js');
const { PageList, SectionList } = require('../models');

exports.create = async (req, res) => {
    try {
        const { title, type, tag, page_id, section_id, image_size, short_description, button1_text, button1_url, button2_text, button2_url, status, order } = req.body;

        let data = {
            slug: convertToSlug(title),
            title,
            type,
            tag,
            image_size,
            page_id,
            section_id,
            short_description,
            button1: {
                text: button1_text,
                url: button1_url
            },
            button2: {
                text: button2_text,
                url: button2_url
            },
            status,
            order
        }

        if (req.files?.image?.[0]?.filename) data.image = req.files?.image?.[0]?.filename;
    
        const newBanner = new Banner(data);

        let result = await newBanner.save();

        return res.successInsert(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.update = async (req, res) => {
   
    try {
        let record = await Banner.findById(req.query.id);
        if (!record) return res.noRecords();

        let data = req.getBody(['title', 'tag', 'page_id', 'section_id', 'short_description', 'button1_text', 'button1_url', 'button2_text', 'button2_url', 'status', 'order']);

        if (req.files?.image?.[0]?.filename) {
            Storage.deleteFile(`${record?.image}`);
            data.image = req.files?.image?.[0]?.filename;
        }

        if (record.title !== data.title) data.slug = convertToSlug(data.title);

        if (data.page_id) {
            const page = await PageList.findById(data.page_id);
            if (page) {
                data.page = page.name;
            }
        }

        if (data.section_id) {
            const section = await SectionList.findById(data.section_id);
            if (section) {
                data.section = section.name;
            }
        }

        data.button1 = {
            text: data.button1_text,
            url: data.button1_url
        };
        data.button2 = {
            text: data.button2_text,
            url: data.button2_url
        };

        delete data.button1_text;
        delete data.button1_url;
        delete data.button2_text;
        delete data.button2_url;

        const result = await record.updateOne(data);
        return res.successUpdate(result);
    } catch (error) {
       
        return res.someThingWentWrong(error);
    }
}

exports.list = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'createdAt', orderDirection = -1 } = req.query;

        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        const searchFilter = {};
       
        searchFilter["$and"] = [{ deletedAt: null }];

        if (query) {
            searchFilter["$or"] = [];
            searchFilter["$or"].push(
                { title: { $regex: query, $options: 'i' } },
                { short_description: { $regex: query, $options: 'i' } }
            );
        }

        const totalCount = await Banner.countDocuments(searchFilter);

        const banners = await Banner.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });
        return res.pagination(banners, totalCount, limit, pageNo);

    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.detail = async (req, res) => {
    try {
        const { slug } = req.params;

        const banner = await Banner.findOne({ slug, deletedAt: null });
        if (!banner) {
            return res.noRecords();
        }
        return res.success(banner);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.getBanner = async (req, res) => {
    try {
        const { page, section } = req.params;
        // console.log("page", page);
        // console.log("section", section);

        const { orderBy = 'order', orderDirection = 1 } = req.query;
        const sortOrder = orderDirection === '1' ? 1 : -1;
        let criteria = { deletedAt: null, status: 1, 'PageList.slug': page, 'SectionList.uniqKey': section };
        // console.log("criteria", criteria);
        let params = { order: orderBy, dir: sortOrder };

        const bannerAggregate = getBannerAggregate(criteria, params);
        const banners = await Banner.aggregate(bannerAggregate);
        // console.log("banners", banners)
            
        if (!banners || banners.length === 0) {
            return res.noRecords();
        }
        return res.success(banners);
    } catch (error) {
        console.log("error", error)
        return res.someThingWentWrong(error);
    }
}

function getBannerAggregate(criteria, params) {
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
            slug: 1,
            type: 1,
            title: 1,
            short_description: 1,
            tag: 1,
            page_id: 1,
            section_id: 1,
            button1: 1,
            button2: 1,
            image: { $concat: [process.env.BASEURL, '/uploads/banner/', '$image'] },
            image_size: 1,
            status: 1,
            order: 1,
            deletedAt: 1,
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
