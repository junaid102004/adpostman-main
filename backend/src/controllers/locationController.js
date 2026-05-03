const Country = require('../models/Country');
const State = require('../models/State');
const City = require('../models/City');
const Storage = require("../helpers/storage.js");

exports.country_json_list = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'name', orderDirection = -1, populer } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        const searchFilter = query ? {
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { country_code: { $regex: query, $options: 'i' } },
            ]
        } : {};
     
        if(populer){
            let params = { order: orderBy, dir: sortOrder, limit : limit };
            const countryAggregate = getCountryAggregate(searchFilter, params);
            const countries = await Country.aggregate(countryAggregate);
            if (!countries || countries.length === 0) return res.noRecords();
            return res.success(countries);
        }
        // Fetch the total count
        const totalCount = await Country.countDocuments(searchFilter);

        // Fetch banners with pagination, sorting, and filtering.
        const countrys = await Country.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });
    
        res.pagination(countrys,totalCount,limit,pageNo);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.updateCountry = async (req, res) => {
    try {
       
        const { id } = req.params;
        const countries = await Country.findOne({id:id});
        if (!countries) return res.noRecords(); 
        let data =  req.body;
        delete data.image
        delete data.banner
        delete data.flag

        if (req.files?.image?.[0]?.filename) {
            Storage.deleteFile(`${countries?.image}`);
            data.image = req.files?.image?.[0]?.filename;
        }
        if (req.files?.banner?.[0]?.filename) {
            Storage.deleteFile(`${countries?.banner}`);
            data.banner = req.files?.banner?.[0]?.filename;
        }
        if (req.files?.flag?.[0]?.filename) {
            Storage.deleteFile(`${countries?.flag}`);
            data.flag = req.files?.flag?.[0]?.filename;
        }

        const result = await countries.updateOne(data);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.country_list = async (req, res) => {
    try {
        const countrys = await Country.find().select('id name numeric_code currency flag title status iso3 emojiU emoji phone_code').sort({ ['name']: 1 });
        if (countrys.length === 0) return res.noRecords();
        return res.success(countrys);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.locationDetail = async (req, res) => {
    try {
        const { id , location} = req.params;
        let result = location === 'country' ? await Country.findOne({id:id}) : location === 'state' ? await State.findOne({id:id}) : await City.findOne({id:id});
        if (!result) return res.noRecords();
        return res.success(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.countryWithState_list = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'name', orderDirection = -1 } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;
      
        const searchFilter = {};
        const andConditions = [];
        if (query) {
            andConditions.push({
                $or: [
                    { name: { $regex: query, $options: 'i' } },
                    { country_code: { $regex: query, $options: 'i' } }
                ]
            });
        }

        if (req.query.stateExits) {
            andConditions.push({ "statesData": { $exists: true, $ne: [] } });
        }

        if (andConditions.length > 0) {
            searchFilter.$and = andConditions;
        }
      
        let params = { skip, order: orderBy, dir: sortOrder, limit : limit };
        const countryAggregate = getCountryAggregateWithState(searchFilter, params);
       
        const countries = await Country.aggregate(countryAggregate);
        if (!countries || countries.length === 0) return res.noRecords();
        return res.success(countries);

    } catch (error) {
        return res.someThingWentWrong(error);
    }
}


exports.state_json_list = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'name', orderDirection = -1, populer = false} = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        // Construct a search filter
        const searchFilter = query ? {
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { country_name: { $regex: query, $options: 'i' } },
            ]
        } : {};

        if(populer){
            let params = { order: orderBy, dir: sortOrder, limit : limit };
            const stateAggregate = getStateAggregate(searchFilter, params);
            const states = await State.aggregate(stateAggregate, { allowDiskUse: true });
            if (!states || states.length === 0) {
                return res.noRecords();
            }
            return res.success(states);
        }
       
        const totalCount = await State.countDocuments(searchFilter);
        const states = await State.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });
        return res.pagination(states,totalCount,limit,pageNo);
       
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.updateState = async (req, res) => {
    try {
        const { id } = req.params;
        const states = await State.findOne({id:id});
        if (!states) return res.noRecords(); 
        let data =  req.body;
        delete data.image
        delete data.banner

        if (req.files?.image?.[0]?.filename) {
            Storage.deleteFile(`${states?.image}`);
            data.image = req.files?.image?.[0]?.filename;
        }
        
        if (req.files?.banner?.[0]?.filename) {
            Storage.deleteFile(`${states?.banner}`);
            data.banner = req.files?.banner?.[0]?.filename;
        }
        const result = await states.updateOne(data);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.state_list = async (req, res) => {
    try {
        let {country_id } = req.params
        const query = country_id ? { country_id } : {};
        const states = await State.find(query).select('id name country_id image title status country_name').sort({ ['name']: 1 });
        if (states.length === 0) return res.noRecords();
        return res.success(states);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.city_json_list = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'name', orderDirection = -1, populer } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        // Construct a search filter
        const searchFilter = query ? {
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { state_name: { $regex: query, $options: 'i' } },
                { country_name: { $regex: query, $options: 'i' } },
            ]
        } : {};

        if(populer){
            let params = { order: orderBy, dir: sortOrder, limit : limit };
            const cityAggregate = getCityAggregate(searchFilter, params);
            const cities = await City.aggregate(cityAggregate);
            if (!cities || cities.length === 0) return res.noRecords();
            return res.success(cities);
        }
        // Fetch the total count
        const totalCount = await City.countDocuments(searchFilter);

        // Fetch banners with pagination, sorting, and filtering
        const cities = await City.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(cities,totalCount,limit,pageNo);
        
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.updateCity = async (req, res) => {
    try {
        const { id } = req.params;
        const cities = await City.findOne({id:id});
        if (!cities) return res.noRecords(); 
        let data =  req.body;
        delete data.image
        delete data.banner

        if (req.files?.image?.[0]?.filename) {
            Storage.deleteFile(`${cities?.image}`);
            data.image = req.files?.image?.[0]?.filename;
        }
        if (req.files?.banner?.[0]?.filename) {
            Storage.deleteFile(`${cities?.banner}`);
            data.banner = req.files?.banner?.[0]?.filename;
        }
        const result = await cities.updateOne(data);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.city_list = async (req, res) => {
    try {
        let {state_id } = req.params
     console.log("satet--",state_id)
        const query = state_id ? { state_id } : {};
        const cities = await City.find(query).select('id name country_id state_id state_name image title status country_name').sort({ ['name']: 1 });
        
        if (cities.length === 0) return res.noRecords();
      
        return res.success(cities);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}


function getCountryAggregate(criteria, params) {
    return [
        {
            $lookup: {
                from: "advertisements",
                let: { countryId: "$id" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$country_id", "$$countryId"] } } },
                    { $project: { _id: 0 } }, // Exclude unnecessary fields
                ],
                as: "advertisements"
            }
        },
        {
            $project: {
                _id: 1,
                id:1, 
                name:1, 
                numeric_code:1, 
                currency:1, 
                image:{ $concat: [process.env.BASEURL, '/uploads/country/', '$image'] }, 
                title:1, 
                status:1, 
                iso3:1,
                ads_count: { $size: "$advertisements" },
            }
        },
        { $match: criteria }, 
        {
            $sort: {
                [params.order]: params.dir, 
            }
        },
        { 
            $limit: params.limit 
        },
    ];
}

function getCountryAggregateWithState(criteria, params) {
    return [
        {
            $lookup: {
                from: "advertisements",
                let: { countryId: "$id" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$country_id", "$$countryId"] } } },
                    { $project: { _id: 0 } }, // Exclude unnecessary fields
                ],
                as: "advertisements"
            }
        },
        {
            $lookup: {
                from: "businesses",
                let: { countryId: "$id" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$country_id", "$$countryId"] } } },
                    { $project: { _id: 0 } }, // Exclude unnecessary fields
                ],
                as: "businesses"
            }
        },
        {
            $lookup: {
                from: "states",
                let: { countryId: "$id" },
                pipeline: [
                    {
                         $match: { $expr: { $eq: ["$country_id", "$$countryId"] } } 
                    },
                    {
                        $lookup: {
                            from: "advertisements",
                            let: { stateId: "$id" },
                            pipeline: [
                                { $match: { $expr: { $eq: ["$state_id", "$$stateId"] } } },
                                { $project: { _id: 0 } }, // Exclude unnecessary fields
                            ],
                            as: "stateadvertisements"
                        }
                    },
                    {
                        $lookup: {
                            from: "businesses",
                            let: { stateId: "$id" },
                            pipeline: [
                                { $match: { $expr: { $eq: ["$state_id", "$$stateId"] } } },
                                { $project: { _id: 0 } }, // Exclude unnecessary fields
                            ],
                            as: "statebusinesses"
                        }
                    },
                    {
                        $project: {
                            _id: 1,
                            id:1, 
                            name:1, 
                            country_id:1, 
                            country_code:1, 
                            image:{ $concat: [process.env.BASEURL, '/uploads/state/', '$image'] }, 
                            banner:{ $concat: [process.env.BASEURL, '/uploads/state/', '$banner'] }, 
                            state_code:1, 
                            type:1, 
                            title:1,
                            description:1,
                            ads_count: { $size: "$stateadvertisements" },
                            businesses_count: { $size: "$statebusinesses" },
                        }
                    },
                ],
                
                as: "statesData"
            }
        },
       
        {
            $project: {
                _id: 1,
                id:1, 
                name:1, 
                numeric_code:1, 
                currency:1, 
                image:{ $concat: [process.env.BASEURL, '/uploads/country/', '$image'] }, 
                title:1, 
                status:1, 
                iso3:1,
                emoji:1,
                flag:{ $concat: [process.env.BASEURL, '/uploads/country/', '$flag'] },
                "statesData":1,
                ads_count: { $size: "$advertisements" },
                businesses_count: { $size: "$businesses" },
            }
        },
        { $match: criteria }, 
        {
            $sort: {
                [params.order]: params.dir, 
            }
        },
        { $skip: params.skip },
        { $limit: params.limit },
    ];
}

function getStateAggregate(criteria, params) {
    return [
        { $match: criteria }, 
        {
            $lookup: {
                from: "advertisements",
                let: { stateId: "$id" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$state_id", "$$stateId"] } } },
                    { $project: { _id: 0 ,state_id:1} }, // Exclude unnecessary fields
                ],
                as: "advertisements"
            }
        },
        {
            $lookup: {
                from: "businesses",
                let: { stateId: "$id" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$state_id", "$$stateId"] } } },
                    { $project: { _id: 0 ,state_id:1} }, // Exclude unnecessary fields
                ],
                as: "businesses"
            }
        },
        {
            $project: {
                _id: 1,
                id:1, 
                name:1, 
                country_id:1, 
                image:{ $concat: [process.env.BASEURL, '/uploads/state/', '$image'] }, 
                title:1, 
                status:1, 
                country_name:1,
                ads_count: { $size: "$advertisements" },
                businesses_count: { $size: "$businesses" },
            }
        },
        {
            $sort: {
                [params.order]: params.dir, 
            }
        },
        { 
            $limit: params.limit 
        },
    ];
}

function getCityAggregate(criteria, params) {
    return [
        { $match: criteria }, 
        {
            $lookup: {
                from: "advertisements",
                let: { cityId: "$id" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$city_id", "$$cityId"] } } },
                    { $project: { _id: 0 ,city_id: 1 } },
                ],
                as: "advertisements"
            }
        },
        {
            $lookup: {
                from: "businesses",
                let: { cityId: "$id" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$city_id", "$$cityId"] } } },
                    { $project: { _id: 0 , city_id: 1} }, // Exclude unnecessary fields
                ],
                as: "businesses"
            }
        },
        {
            $project: {
                _id: 1,
                id:1, 
                name:1, 
                country_id:1, 
                country_name:1, 
                state_id:1, 
                state_name:1, 
                image:{ $concat: [process.env.BASEURL, '/uploads/city/', '$image'] }, 
                title:1, 
                status:1, 
                country_name:1,
                ads_count: { $size: "$advertisements" },
                businesses_count: { $size: "$businesses" },
            }
        },
        {
            $sort: {
                [params.order]: params.dir, 
            }
        },
        { 
            $limit: params.limit 
        },
    ];
}

