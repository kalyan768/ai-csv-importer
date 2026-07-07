# AI CSV Importer

An AI-powered CSV Importer that allows users to upload customer data in CSV format, preview the data, intelligently map it to a CRM schema using Groq AI (Llama 3.3), and display the transformed CRM records with an import summary.

---

## Features

- Upload CSV files
- Preview CSV data before importing
- AI-powered CRM field mapping using Groq LLM
- Automatic field matching
- Skip invalid records
- Import Summary
  - Total Records
  - Imported Records
  - Skipped Records
- CRM Records Preview
- Error Handling
- Clean and Responsive User Interface

---

## Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- Axios
- PapaParse

### Backend
- Node.js
- Express.js
- Multer
- csv-parser
- Groq API

---

## Project Structure

```
ai-csv-importer/
│
├── frontend/
│   ├── app/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## AI Mapping

The application uses **Groq Llama 3.3 70B Versatile** model to transform CSV records into a CRM-compatible JSON format.

Mapped CRM Fields:

- created_at
- name
- email
- country_code
- mobile_without_country_code
- company
- city
- state
- country
- lead_owner
- crm_status
- crm_note
- data_source
- possession_time
- description

The AI also:

- Detects similar column names
- Leaves unknown values empty
- Skips invalid records
- Returns structured JSON output

---

## Installation

### 1. Clone Repository

```bash
git clone https://github.com/kalyan768/ai-csv-importer.git
cd ai-csv-importer
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Example:

```env
GROQ_API_KEY=YOUR_GROQ_API_KEY
PORT=5000
```

Start Backend

```bash
npm start
```

Backend runs on:

```
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:3000
```

---

## API Endpoint

### Upload CSV

**POST**

```
/api/upload
```

Request:

- multipart/form-data
- csv file

Response Example

```json
{
  "success": true,
  "message": "CSV imported successfully.",
  "totalRecords": 3,
  "imported": 3,
  "skipped": 0,
  "crmData": [
    {
      "name": "John Doe",
      "email": "john@gmail.com",
      "mobile_without_country_code": "9876543210",
      "city": "Hyderabad",
      "crm_status": "GOOD_LEAD_FOLLOW_UP"
    }
  ]
}
```

---

## Sample Workflow

1. Upload a CSV file
2. Preview CSV records
3. Click **Confirm Import**
4. Backend sends records to Groq AI
5. AI converts data into CRM format
6. Display Import Summary
7. Display CRM Records

---

## Error Handling

- Invalid file upload
- Empty CSV
- CSV parsing errors
- AI response parsing errors
- Server errors

---

## Future Improvements

- Download CRM data as CSV
- Pagination
- Authentication
- Database Integration
- Search & Filter
- Duplicate Detection
- Dashboard Analytics

---

## Author

**Mandadhi Kalyan**

- GitHub: https://github.com/kalyan768

---

## License

This project was developed as part of a Software Developer Internship Assignment.
