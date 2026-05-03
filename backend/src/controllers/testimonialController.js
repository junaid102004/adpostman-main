
const TestimonialModel = require('../models/Testimonial');
const Storage = require("../helpers/storage.js");



exports.create = async (req, res) => {
    try {
        let data = req.body
        if (req.files?.image?.[0]?.filename) data.image = req.files?.image?.[0]?.filename;
        const testimonial = await TestimonialModel.create(data);
        return res.successInsert(testimonial);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.list_json = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'name', orderDirection = -1 } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        const searchFilter = {};
        searchFilter["$and"] = [{ deletedAt: null }];
        if(query){
            
            searchFilter["$or"] = [];
            searchFilter["$or"].push(
                { name: { $regex: query, $options: 'i' } },
                { title: { $regex: query, $options: 'i' } },
            );
        }
        // Fetch the total count
        const totalCount = await TestimonialModel.countDocuments(searchFilter);

        const testimonial = await TestimonialModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(testimonial,totalCount,limit, pageNo );

    } catch (error) {
        return res.datatableNoRecords();
    }
}

exports.list = async (req, res) => {
    try {
        const testimonial = await TestimonialModel.find({deletedAt:null}).sort({ ['name']: 1 });
        if (testimonial.length === 0)return res.noRecords();
        return res.success(testimonial);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.getTestimonial = async (req, res) => {
    try {
        const {id } = req.params;
        const where = { deletedAt: null, id:id};
        const testimonial = await TestimonialModel.findOne(where);
        if (!testimonial) {
            return res.noRecords();
        }
        return res.success(testimonial);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const testimonial = await TestimonialModel.findById(id);
      
        if (!testimonial) return res.noRecords();

        let data = req.body;
        delete data.image
        
        if (req.files?.image?.[0]?.filename){
            Storage.deleteFile(`${testimonial?.image}`);
            data.image = req.files?.image?.[0]?.filename;
        } 

        const result = await testimonial.updateOne(data);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}


