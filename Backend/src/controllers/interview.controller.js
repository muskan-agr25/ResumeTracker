const pdfParse = require("pdf-parse")
const generateInterviewReport = require("../services/ai.service")
const interviewReportModel =  require("../models/interviewReport.model")
const { resume } = require("../services/temp")

async function generateinterViewReportController(req,res) {

    
    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    
    // const resumeContent =  pdfParse(req.file.buffer)
    const {selfDescription,jobDescription }= req.body

    const  interviewreportByAi = await generateInterviewReport({
        resume:resumeContent.text,
        selfDescription,
        jobDescription
    })

    const interviewReport  = await  interviewReportModel.create({
        user:req.user.id,
        resume : resumeContent.text,
        selfDescription,
        jobDescription,
        // destructure the interview report
        ...interviewreportByAi
    })

    res.status(201).json({
        message:"Interview Report generated succesfully",
        interviewReport
    })
}

module.exports ={generateinterViewReportController}