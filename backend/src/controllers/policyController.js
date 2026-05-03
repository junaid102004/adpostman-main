// const PageList = require('../models/PageList');
// const SectionList = require('../models/SectionList');
// const Policy = require('../models/Policy');

// exports.getPoliciesByPage = async (req, res) => {
//   try {
//     const { pageId } = req.params;
//     console.log('Received pageId:', pageId);

//     // Check if the page exists in the database
//     const page = await PageList.findById(pageId);
//     if (!page) {
//       return res.status(404).json({ message: 'Page not found' });
//     }

//     // Fetch related sections
//     const sections = await SectionList.find({ page_id: pageId });

//     // Fetch policies sorted by 'order'
//     const policies = await Policy.find({ page_id: pageId }).sort({ order: 1 });

//     return res.status(200).json({
//       page: page,
//       sections: sections,
//       policies: policies
//     });
//   } catch (error) {
//     console.error('Error fetching policies:', error);
//     return res.status(500).json({ message: 'Server error' });
//   }
// };

// // Function to add a section and policy under a specific page
// exports.addSectionAndPolicy = async (req, res) => {
//   try {
//     console.log('Request Body:', req.body);  // Debugging line to check the received body

//     const { pageId, sectionName, policyTitle, policyDescription, policyOrder } = req.body;

//     console.log('Received pageId:', pageId);  // Debugging line to check the received pageId

//     // Step 1: Check if the Page exists
//     const page = await PageList.findById(pageId);
//     if (!page) {
//       console.log('Page not found');  // Debugging line to check if page is missing
//       return res.status(404).json({ message: 'Page not found' });
//     }

//     console.log('Page found:', page);  // Debugging line to ensure the page is fetched successfully

//     // Step 2: Create a new Section for the Page
//     const section = new SectionList({
//       name: sectionName,
//       page_id: pageId,  // Reference to the page this section belongs to
//     });

//     // Save the section to the database
//     const savedSection = await section.save();

//     // Step 3: Create a new Policy for the Section under the Page
//     const policy = new Policy({
//       page: page.name,  // The name of the page (or any field you want to reference)
//       page_id: pageId,  // The page id to which this policy belongs
//       section: sectionName,  // The name of the section (you can also use section_id)
//       section_id: savedSection._id,  // Reference to the saved section
//       title: policyTitle,
//       description: policyDescription,
//       order: policyOrder,
//     });

//     // Save the policy to the database
//     const savedPolicy = await policy.save();

//     // Step 4: Send a response with the created Section and Policy
//     return res.status(201).json({
//       message: 'Section and Policy added successfully',
//       section: savedSection,
//       policy: savedPolicy,
//     });
//   } catch (error) {
//     console.error('Error inserting section and policy:', error);
//     return res.status(500).json({ message: 'Server error' });
//   }
// };
