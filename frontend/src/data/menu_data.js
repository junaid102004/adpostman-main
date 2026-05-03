export default [
    {
        name: "Dashboard",
        icon: "fa-solid fa-gauge-high",
        url: `/admin/dashboard`
    },
    {
        name: "Enquiry",
        icon: "fa-solid fa-address-card",
        url: `/admin/enquiry`
    },
    {
        name: "Newsletter",
        icon: "fa-solid fa-envelope-open-text",
        url: `/admin/newsletter`
    },
    {
        name: "Faq Requests",
        icon: "fa-solid fa-clipboard-question",
        url: `/admin/faqrequest`
    },
    {
        name: "Retreats",
        icon: "fa-solid fa-bench-tree",
        url: `/admin/retreat`
    },
    {
        name: "Plans",
        icon: "fa-solid fa-memory",
        children: [
            {
                name: "Membership Plan",
                url: `/admin/membership-plan`,
            },
            {
                name: "Add-On Plan",
                url: `/admin/addon-plan`,
            },
            {
                name: "Promotion Plan",
                url: `/admin/permotion-plan`,
            }
        ],
    },
    {
        name: "Purchased Plans",
        icon: "fa-solid fa-memory",
        children: [
            {
                name: "Membership Plan",
                url: `/admin/membership-plan-logs`,
            },
            {
                name: " Add-On Plan",
                url: `/admin/addon-plan-logs`,
            },
            {
                name: " Promotion Plan",
                url: `/admin/promotion-plan-logs`,
            }
        ],
    },
    {
        name: "Master",
        icon: "fa-solid fa-sparkles",
        children: [
            {
                name: "Role",
                url: `/admin/role`
            },
            {
                name: "Sub-Admin",
                url: `/admin/subadmin`,
            },
            {
                name: "Customer",
                url: `/admin/customer`,
            },
            {
                name: "Category",
                url: `/admin/category`
            },
            {
                name: "Business",
                url: `/admin/business`,
            },
            {
                name: "Advertisement",
                url: `/admin/advertisement`,
            },
            {
                name: "Designations",
                url: `/admin/designation`
            },
            {
                name: "Blog Author",
                url: `/admin/blogauthor`
            },
            {
                name: "Blog",
                url: `/admin/blog`
            },
        ]
    },

    {
        name: "Content",
        icon: "fa-regular fa-solid fa-photo-film",
        children: [
            {
                name: "Banner",
                icon: "fa-solid fa-image",
                url: `/admin/banner`
            },
            {
                name: "CMS Pages",
                icon: "fa-solid fa-image",
                url: `/admin/cms_page`
            },
            {
                name: "Testimonial",
                url: `/admin/testimonial`,
            },
            {
                name: "Our Team",
                url: `/admin/ourteam`,
            },
            {
                name: "Sponsor",
                url: `/admin/sponsor`,
            },
            {
                name: "FAQ Category",
                icon: "fa-solid fa-image",
                url: `/admin/faqCategory`
            },
            {
                name: "Faq",
                url: `/admin/faq`,
            },
            {
                name: "Label",
                url: `/admin/label`,
            },
        ]
    },
    {

        name: "Ad Options",
        icon: "fa-solid fa-option",
        children: [
            {
                name: "Tags",
                url: `/admin/tag`,
            },
            {
                name: "Currency",
                url: `/admin/currency`,
            },
            {
                name: "Price Unit",
                url: `/admin/priceunit`,
            },
            {
                name: "Ad Label",
                url: `/admin/adlabel`,
            },
            {
                name: "Condition",
                url: `/admin/condition`,
            },
        ]
    },
    {
        name: "Location",
        icon: "fa-solid fa-location-dot",
        children: [
            {
                name: "Country",
                url: `/admin/country`,
            },
            {
                name: "State",
                url: `/admin/state`,
            },
            {
                name: "City",
                url: `/admin/city`,
            },

        ]
    },
    {
        name: "App Setting",
        icon: "fa-solid fa-gear fa-spin",
        children: [
            {
                name: "General Setting",
                url: `/admin/general-settings/1`,
            },
            {
                name: "Email Setting",
                url: `/admin/general-settings/2`,
            },
            {
                name: "Social Links Setting",
                url: `/admin/general-settings/3`,
            },
            {
                name: "Performance Overview",
                url: `/admin/general-settings/4`,
            },
        ]
    },
]
