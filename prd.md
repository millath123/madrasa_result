Here is the updated PRD for your Madrasa Result Website (Frontend Only – React + Vite).

📘 Product Requirements Document (PRD)
📌 Project Name: Madrasa Result Portal (Frontend Only)
1️⃣ Overview

The Madrasa Result Portal is a frontend-only web application built using React + Vite that allows students from Class 1 to Class 10 to check their exam results.

There is no backend or database.
Student result data will be stored locally in:

JSON file OR

Static JavaScript array

The system will:

Allow students to select DOB

Select class from dropdown

Display result (Pass / Fail)

Show Congratulations message for passed students

2️⃣ Objectives

Simple and fast result checking system

No backend required

Fully responsive design

Easy to deploy (Netlify / Vercel / Hosting)

3️⃣ Target Users

Madrasa Students (Class 1 – Class 10)

4️⃣ Features & Functional Requirements
🏠 4.1 Landing Page
Description:

Main public page of the website.

UI Elements:

Madrasa Logo

Title: “Madrasa Annual Exam Result 2026”

Short welcome text

Show Result Button

Functional Requirements:

On clicking Show Result, navigate to Login Page

Responsive layout

Clean design

🔐 4.2 Login Page
Description:

Students enter their details to check results.

Input Fields:

📅 Date of Birth (Date Picker)

📘 Class Dropdown:

Class 1

Class 2

Class 3

Class 4

Class 5

Class 6

Class 7

Class 8

Class 9

Class 10

Submit Button

Validation Rules:

DOB is required

Class selection is required

If no matching record found → show:

"No result found. Please check your details."

Functional Flow:

Student selects DOB

Student selects Class

Click Submit

App checks data from local JSON

If match found → navigate to Result Page

If not found → show error message

📊 4.3 Result Page
Display Information:

Student Name

Class

Result Status (PASS / FAIL)

If PASS:

Show green badge: ✅ PASS

Show message:

🎉 Congratulations! You have successfully passed.

If FAIL:

Show red badge: ❌ FAIL

Show message:

Better luck next time. Keep trying!

Buttons:

Back to Home

Check Another Result

5️⃣ Data Handling (Frontend Only)

Student data will be stored like this:

const students = [
  {
    name: "Ahmed Ali",
    dob: "2012-05-10",
    class: 5,
    result: "pass"
  },
  {
    name: "Amina Rahman",
    dob: "2011-08-15",
    class: 6,
    result: "fail"
  }
];

The app will:

Compare DOB

Compare Class

Display result if matched

6️⃣ Technical Stack

React (Vite)

React Router DOM

useState

useNavigate

Basic CSS or Tailwind CSS

7️⃣ Folder Structure
src/
 ├── pages/
 │     ├── Landing.jsx
 │     ├── Login.jsx
 │     ├── Result.jsx
 │
 ├── data/
 │     └── students.js
 │
 ├── App.jsx
 ├── main.jsx
8️⃣ User Flow

Landing Page
⬇
Login Page
⬇
Result Page

9️⃣ Non-Functional Requirements

Fully mobile responsive

Clean UI

Fast loading (Vite optimized)

Simple navigation

🔟 Future Enhancements (Optional)

Admin upload page

Print result option

PDF download

Percentage display

Rank display

Theme customization

If you want next, I can provide:

✅ Complete React + Vite code

✅ UI Design layout structure

✅ Tailwind styled version

✅ Sample student data for 50 students

✅ Deployment guide

Tell me what you want next 😊