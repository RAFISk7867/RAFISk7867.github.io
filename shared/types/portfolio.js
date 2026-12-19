/**
 * Shared JSDoc typedefs describing the MongoDB-backed REST API contracts.
 *
 * @typedef {Object} ProfileDTO
 * @property {string} fullName
 * @property {string} headline
 * @property {string[]} titles
 * @property {string} supportingIntro
 * @property {string} aboutBio
 * @property {string} journeyAI
 * @property {string} journeyFullStack
 * @property {string} journeySAP
 * @property {string} careerGoals
 * @property {string[]} interests
 * @property {string} location
 * @property {string} profilePhoto
 * @property {string} resumeUrl
 * @property {string} email
 * @property {{ linkedin?: string, github?: string, x?: string, portfolio?: string }} socialLinks
 * @property {boolean} isPlaceholder
 *
 * @typedef {Object} SkillDTO
 * @property {string} _id
 * @property {string} name
 * @property {string} category
 * @property {string} icon
 * @property {number} order
 *
 * @typedef {Object} ProjectDTO
 * @property {string} _id
 * @property {string} title
 * @property {string} slug
 * @property {string} category
 * @property {string} shortDescription
 * @property {string} problemStatement
 * @property {string} solution
 * @property {string[]} features
 * @property {string[]} technologies
 * @property {string} coverImage
 * @property {string[]} screenshots
 * @property {string[]} additionalImages
 * @property {string} githubUrl
 * @property {string} liveDemoUrl
 * @property {boolean} featured
 * @property {number} order
 * @property {boolean} isPlaceholder
 *
 * @typedef {Object} CertificationDTO
 * @property {string} _id
 * @property {string} title
 * @property {string} issuer
 * @property {string} issueDate
 * @property {string} credentialId
 * @property {string} verificationUrl
 * @property {string} credlyUrl
 * @property {string} certificateImage
 * @property {string} details
 * @property {number} order
 * @property {boolean} isPlaceholder
 *
 * @typedef {Object} ExperienceDTO
 * @property {string} _id
 * @property {string} company
 * @property {string} role
 * @property {string} duration
 * @property {string} type
 * @property {string} description
 * @property {string[]} responsibilities
 * @property {string[]} technologies
 * @property {string[]} projectsCompleted
 * @property {string[]} images
 * @property {string} certificateImage
 * @property {number} order
 * @property {boolean} isPlaceholder
 *
 * @typedef {Object} AchievementDTO
 * @property {string} _id
 * @property {string} title
 * @property {string} description
 * @property {string} date
 * @property {string} eventDetails
 * @property {string} image
 * @property {string} awardImage
 * @property {string} verificationUrl
 * @property {number} order
 * @property {boolean} isPlaceholder
 *
 * @typedef {Object} EducationDTO
 * @property {string} _id
 * @property {string} institution
 * @property {string} degree
 * @property {string} branch
 * @property {string} graduationYear
 * @property {string} academicInfo
 * @property {string[]} workshops
 * @property {string[]} achievements
 * @property {number} order
 * @property {boolean} isPlaceholder
 */

export {};
