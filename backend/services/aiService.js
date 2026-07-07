const groq = require("../config/groq");

async function mapCSVToCRM(records) {
  const prompt = `
You are an AI CRM data extractor.

Convert the following records into a JSON array with these fields:

created_at
name
email
country_code
mobile_without_country_code
company
city
state
country
lead_owner
crm_status
crm_note
data_source
possession_time
description

Rules:
- Return ONLY a JSON array.
- Skip records without both email and mobile.
- Map similar column names intelligently.
- Leave unknown values as "".
- crm_status must be one of:
GOOD_LEAD_FOLLOW_UP
DID_NOT_CONNECT
BAD_LEAD
SALE_DONE

Records:
${JSON.stringify(records)}
`;

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0,
  });

  return response.choices[0].message.content;
}

module.exports = { mapCSVToCRM };
