export interface Service {
  id: string; code: string; name: string; summary: string;
  tasks: string[]; deliverables: string[];
}

export const SERVICES: Service[] = [
  {
    id: 'data-entry', code: 'A', name: 'Data entry and data management',
    summary: 'Accurate, organized and updated information across your spreadsheets, databases and business systems.',
    tasks: ['Data entry from documents, PDFs, images and source files', 'Excel and Google Sheets data entry', 'Database creation and maintenance', 'CRM data entry and updates', 'Data cleaning and standardization', 'Duplicate identification and removal', 'Data validation and error identification', 'Data formatting and restructuring', 'Data migration between spreadsheets and systems', 'Contact and customer database management', 'Data consolidation from multiple sources', 'Record updating and maintenance'],
    deliverables: ['Updated databases and spreadsheets', 'Cleaned and standardized datasets', 'Structured Excel or CSV files', 'Data validation and error reports', 'Duplicate and exception reports'],
  },
  {
    id: 'data-processing', code: 'B', name: 'Data processing and document digitization',
    summary: 'Unstructured and semi-structured information turned into organized, usable data.',
    tasks: ['PDF-to-Excel conversion', 'PDF-to-Word conversion', 'Document data extraction', 'Invoice data extraction', 'Form processing', 'Document indexing and categorization', 'Information extraction from scanned documents', 'Data classification and sorting', 'Data compilation and consolidation', 'Document digitization support', 'Structured data preparation', 'Document-based database creation'],
    deliverables: ['Structured Excel or CSV datasets', 'Processed documents', 'Document indexes', 'Categorized records', 'Extraction and exception reports'],
  },
  {
    id: 'back-office', code: 'C', name: 'Back-office operations',
    summary: 'Administrative and operational support for recurring workflows, so your routine workload goes down.',
    tasks: ['Order processing and order data entry', 'Purchase order data management', 'Invoice processing and data entry', 'Document verification', 'Records management', 'Administrative data maintenance', 'Transaction data processing', 'Operational tracking and reporting', 'Spreadsheet-based process management', 'Status updates and follow-up tracking', 'Data compilation for business reports', 'Workflow documentation and administrative support'],
    deliverables: ['Updated transaction records', 'Order and invoice trackers', 'Operational reports', 'Document verification records', 'Organized business records', 'Daily, weekly or monthly status reports'],
  },
  {
    id: 'business-support', code: 'D', name: 'Business and administrative support',
    summary: 'Research, information management and routine administrative tasks.',
    tasks: ['Web research and data collection', 'Business information research', 'Lead list building', 'Contact database creation', 'Company information compilation', 'CRM record maintenance', 'Product listing data management', 'Spreadsheet management', 'Information verification', 'Administrative documentation', 'Data organization and reporting', 'Business information compilation'],
    deliverables: ['Verified business information lists', 'Organized lead databases', 'Updated CRM records', 'Product data sheets', 'Research reports', 'Structured business information'],
  },
];

export const INDUSTRIES = [
  { name: 'E-commerce and retail', text: 'Product data management, inventory data updates, product listings, order data processing and catalogue management.' },
  { name: 'Professional and accounting services', text: 'Invoice data entry, document processing, records management and spreadsheet support.' },
  { name: 'Real estate and property management', text: 'Property database management, listing updates, lead records, document indexing and information processing.' },
  { name: 'Recruitment and staffing', text: 'Candidate database management, CV data extraction, recruitment records, job data management and spreadsheet maintenance.' },
  { name: 'Logistics and supply chain', text: 'Shipment records, order information, tracking data, documentation and operational spreadsheets.' },
  { name: 'Small and medium businesses', text: 'Administrative support, data management, document processing, business research and routine operational tasks.' },
];

export const STEPS = [
  { name: 'Requirement understanding', text: 'We understand your requirements, task details, volume, timeline, expected output and quality expectations.' },
  { name: 'Scope and project planning', text: 'We define the scope, deliverables, workflow, timeline, communication method and pricing.' },
  { name: 'Sample review and pilot', text: 'Where appropriate, we review sample data or complete a small pilot to set the process and quality standards.' },
  { name: 'Process execution', text: 'We perform the work according to agreed instructions, formats and process requirements.' },
  { name: 'Quality control', text: 'We check accuracy, completeness, formatting, duplicates and compliance with your instructions.' },
  { name: 'Delivery and feedback', text: 'We deliver in the agreed format, address agreed corrections and collect your feedback.' },
  { name: 'Continuous improvement', text: 'For recurring projects, we refine workflows, documentation, reporting and quality checks.' },
];

export const QUALITY = ['Defined processing instructions', 'Standardized data formats', 'Validation rules and checklists', 'Duplicate and completeness checks', 'Sample-based or full verification, depending on the project', 'Exception and error reporting', 'Final deliverable review', 'Documented correction procedures', 'Clear communication of project status'];

export const SECURITY = ['Confidentiality agreements where required', 'Restricted access to project information', 'Secure handling of client files', 'Controlled file-sharing arrangements', 'Password-protected systems and multifactor authentication where available', 'Clear data retention and deletion procedures', 'Appropriate handling of confidential and personal information', 'Adherence to applicable client security requirements and legal obligations'];

export const ENGAGEMENTS = [
  { name: 'Project-based', text: 'One-time assignments, data conversion, database cleanup, document processing and defined deliverables.' },
  { name: 'Recurring', text: 'Daily, weekly or monthly workloads that need consistent support.' },
  { name: 'Volume-based', text: 'Pricing by records, documents, invoices, pages, products or other measurable units.' },
  { name: 'Hourly', text: 'Tasks with variable requirements or workloads that are hard to define in advance.' },
  { name: 'Dedicated support', text: 'Ongoing help with defined operational tasks and a predictable workload.' },
];

export const REASONS = [
  { name: 'Reliable execution', text: 'We follow instructions, keep consistency and deliver to agreed requirements.' },
  { name: 'Attention to detail', text: 'Small data errors can affect larger processes, so our work includes verification and quality checks.' },
  { name: 'Flexible support', text: 'Services adapt to project-based, recurring and volume-based needs.' },
  { name: 'Structured processes', text: 'Documented workflows, organized tracking and standardized deliverables.' },
  { name: 'Responsive communication', text: 'Clear communication from requirements gathering to delivery.' },
  { name: 'Client-focused approach', text: 'Practical solutions built around your operational needs.' },
];

export const SAMPLES = ['Customer database cleaning and standardization', 'Invoice information extraction and processing', 'E-commerce product catalogue organization', 'Document classification and indexing', 'Spreadsheet consolidation and reporting', 'Data validation and error identification'];
