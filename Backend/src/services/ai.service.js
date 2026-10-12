const {GoogleGenAI} = require("@google/genai")
const {z}=require("zod")
const { zodToJsonSchema } = require("zod-to-json-schema")

const ai = new GoogleGenAI({
    apiKey:process.env.GOOGLE_GENAI_API_KEY,
    
})


const interviewReportSchema = z.object({
    matchScore : z.number().describe("The match score between 0 and 100 indicating how well the candidate matches the job description") ,
    technicalQue : z.array(z.object({
        question : z.string().describe("The technical question can be asked in the interview") ,
       intention: z.string().describe("The intention behind asking this question in the interview") ,
       answer:z.string().describe("how to answer this question , what points to be covered in the answer,what approach to be taken to answer this question")
    

    })),

    behaviouralQue : z.array(z.object({
        question : z.string().describe("The behavioural question can be asked in the interview") ,
       intention: z.string().describe("The intention behind asking this question in the interview") ,
       answer:z.string().describe("how to answer this question , what points to be covered in the answer,what approach to be taken to answer this question")
    })).describe("The behavioural questions can be asked in the interview")
,
    skillGaps:z.array(z.object({
    skill : z.string().describe("The skill which the candidate is lacking") ,
    severity : z.enum(["low","medium","high"]).describe("The severity of the skill gap") ,
    })).describe("The skill gaps that the candidate needs to work on") ,

    preparationPlan : z.array(z.object({
    day : z.number().describe("The day number of the preparation plan") ,
focus : z.string().describe("The focus of the preparation for that day") ,
tasks : z.array(z.string()).describe("The tasks to be done on that day for preparation") ,
    })).describe("The preparation plan for the candidate to prepare for the interview")
})


async function generateInterviewReport({resume,selfDescription,jobDescription}) {

const prompt = `Generate an interview report for a candidate with the following details:
                        Resume: ${resume}
                        Self Description: ${selfDescription}
                        Job Description: ${jobDescription}
`

    
    const response = await ai.models.generateContent({
        // model :"gemini-3-flash-preview",
         model :"gemini-2.5-flash",
       
        contents:prompt,
        config:{
            responseMimeType  :"application/json",
            responseSchema : zodToJsonSchema(interviewReportSchema)

        }
    })
   
    return JSON.parse(response.text)
}

module.exports = generateInterviewReport