// server/applicantModel.js

const mongoose = require('mongoose');

const applicantSchema = new mongoose.Schema({
    // --- 1. Basic Info ---
    businessName: { type: String, required: true },
    fullName: { type: String, required: true },
    age: { type: Number, required: true },
    mobile: { type: String, required: true },
    email: { type: String, required: true },
    address: String,
    city: String,
    state: String,
    postalCode: String,
    country: String,
    education: String,
    
    // --- 2. Business Details ---
    businessDescription: String,
    productDescription: String,
    novelty: String,
    teamSize: String,
    competitors: String,
    marketSize: String,
    marketSurvey: String,
    validationSurvey: String,
    projectCostEstimate: String,
    revenueModel: String,
    machineryNeeded: String,

    // --- 3. Cost Breakup (From the 'costs' state) ---
    preOp: Number,
    prototype: Number,
    marketing: Number,
    equipment: Number,
    capital: Number,
    other: Number,
    totalCost: Number, 

    // --- 4. Services Expected (Q18) ---
    labAccess: String,
    libraryAccess: String,
    technicalConsulting: String,
    marketAssessment: String,
    technoEconomic: String,
    processDevelopment: String,
    productEvaluation: String,
    iprAssistance: String,
    advisoryServices: String,
    brandingMarketing: String,
    anyOther: String,
    anyOtherExplanation: String,

    // --- 5. References (Q19) ---
    ref1Name: String,
    ref1Org: String,
    ref1Address: String,
    ref1Phone: String,
    ref1Email: String,
    ref2Name: String,
    ref2Org: String,
    ref2Address: String,
    ref2Phone: String,
    ref2Email: String,

    // --- 6. Declaration & Metadata (Q20) ---
    declaration: { type: Boolean, required: true },
    date: Date,
    place: String,
    submissionDate: { type: Date, default: Date.now } // MongoDB timestamp
});

const Applicant = mongoose.model('Applicant', applicantSchema);
module.exports = Applicant;