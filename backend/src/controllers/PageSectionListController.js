const { PageList, SectionList ,CmsPage} = require('../models/index');

exports.page_list = async (req, res) => {
    try {
        const pages = await PageList.find().sort({ ['name']: 1 });
        if (!Array.isArray(pages) || pages.length === 0) return res.noRecords();
        return res.success(pages);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}
exports.pagedetail = async (req, res) => {
    try {
        const {slug} = req.params
        const pages = await PageList.findOne({slug});
        if (!pages) return res.noRecords();
        const pagedata = await CmsPage.find({page_id:pages._id});
        return res.success(pagedata);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.section_list = async (req, res) => {
    try {
        const { page_id } = req.params;
        if (!page_id) return res.status(400).send('page_id is required');

        const sections = await SectionList.find({ page_id }).sort({ ['name']: 1 });
        if (!Array.isArray(sections) || sections.length === 0) return res.noRecords();
        return res.success(sections);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.add_section = async (req, res) => {
    try {
    
        const { page_id, name, uniqKey } = req.body;
        if (!page_id || !name || !uniqKey) return res.status(400).send('Missing required fields');

        const newSection = new SectionList({ page_id, name, uniqKey });
        await newSection.save();

        return res.success(newSection);
    } catch (error) {
        console.error("Error in add_section:", error);
        return res.someThingWentWrong(error);
    }
}