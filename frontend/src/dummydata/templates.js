export const educationTemplates = [
  {
    id: "TPL-001",
    name: "Standard High School Transcript (Science)",
    content: `
      <div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto; border: 1px solid #ccc; padding: 20px;">
          <h2 style="text-align: center; color: #0B5FFF; border-bottom: 2px solid #246BFF; padding-bottom: 10px;">
              HIGH SCHOOL ACADEMIC REPORT
          </h2>
          <p style="margin-top: 20px;"><strong>Student Name:</strong> [STUDENT_NAME]</p>
          <p><strong>Class:</strong> SS 3 (Science Stream)</p>
          <p><strong>Academic Year:</strong> [ACADEMIC_YEAR]</p>

          <table style="width: 100%; border-collapse: collapse; margin-top: 30px;">
              <thead>
                  <tr style="background-color: #f2f2f2;">
                      <th style="border: 1px solid #ccc; padding: 8px; text-align: left; width: 60%;">SUBJECT</th>
                      <th style="border: 1px solid #ccc; padding: 8px; text-align: center; width: 20%;">GRADE</th>
                      <th style="border: 1px solid #ccc; padding: 8px; text-align: center; width: 20%;">REMARKS</th>
                  </tr>
              </thead>
              <tbody>
                  <tr><td style="border: 1px solid #ccc; padding: 8px;">Mathematics</td><td style="border: 1px solid #ccc; padding: 8px; text-align: center;">[MATH_GRADE]</td><td style="border: 1px solid #ccc; padding: 8px;">[MATH_REMARKS]</td></tr>
                  <tr><td style="border: 1px solid #ccc; padding: 8px;">English Language</td><td style="border: 1px solid #ccc; padding: 8px; text-align: center;">[ENG_GRADE]</td><td style="border: 1px solid #ccc; padding: 8px;">[ENG_REMARKS]</td></tr>
                  <tr><td style="border: 1px solid #ccc; padding: 8px;">Physics</td><td style="border: 1px solid #ccc; padding: 8px; text-align: center;">[PHY_GRADE]</td><td style="border: 1px solid #ccc; padding: 8px;">[PHY_REMARKS]</td></tr>
                  <tr><td style="border: 1px solid #ccc; padding: 8px;">Chemistry</td><td style="border: 1px solid #ccc; padding: 8px; text-align: center;">[CHEM_GRADE]</td><td style="border: 1px solid #ccc; padding: 8px;">[CHEM_REMARKS]</td></tr>
                  <tr><td style="border: 1px solid #ccc; padding: 8px;">Biology</td><td style="border: 1px solid #ccc; padding: 8px; text-align: center;">[BIO_GRADE]</td><td style="border: 1px solid #ccc; padding: 8px;">[BIO_REMARKS]</td></tr>
                  <tr><td style="border: 1px solid #ccc; padding: 8px;">Further Mathematics</td><td style="border: 1px solid #ccc; padding: 8px; text-align: center;">[FMATH_GRADE]</td><td style="border: 1px solid #ccc; padding: 8px;">[FMATH_REMARKS]</td></tr>
              </tbody>
          </table>

          <p style="margin-top: 30px; font-weight: bold;">GPA for Semester: [GPA]</p>
          <p><strong>Principal's Comment:</strong> [PRINCIPAL_COMMENT]</p>
          <p style="text-align: right; margin-top: 40px;">Date: [REPORT_DATE]</p>
      </div>
    `,
  },
  {
    id: "TPL-002",
    name: "University Semester Result (Computer Science)",
    content: `
      <div style="font-family: 'Times New Roman', serif; max-width: 800px; margin: 0 auto; border: 2px solid #262626; padding: 30px;">
          <h1 style="text-align: center; color: #262626; margin-bottom: 5px;">UNIVERSITY OF [UNIVERSITY_NAME]</h1>
          <h3 style="text-align: center; margin-top: 5px; color: #6B6B6B;">SEMESTER EXAMINATION RESULT</h3>
          
          <div style="display: flex; justify-content: space-between; margin-top: 30px; border-bottom: 1px dashed #D9D9D9; padding-bottom: 10px;">
              <span><strong>Matric No:</strong> [MATRIC_NO]</span>
              <span><strong>Name:</strong> [STUDENT_NAME]</span>
              <span><strong>Level:</strong> [LEVEL]</span>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
              <thead>
                  <tr style="background-color: #F6F6F7;">
                      <th style="border: 1px solid #ccc; padding: 10px; text-align: left;">Course Code</th>
                      <th style="border: 1px solid #ccc; padding: 10px; text-align: left;">Course Title</th>
                      <th style="border: 1px solid #ccc; padding: 10px; text-align: center;">Credit Units (CU)</th>
                      <th style="border: 1px solid #ccc; padding: 10px; text-align: center;">Score</th>
                      <th style="border: 1px solid #ccc; padding: 10px; text-align: center;">Grade</th>
                  </tr>
              </thead>
              <tbody>
                  <tr><td style="border: 1px solid #ccc; padding: 8px;">CSC 301</td><td style="border: 1px solid #ccc; padding: 8px;">Data Structures & Algorithms</td><td style="border: 1px solid #ccc; padding: 8px; text-align: center;">3</td><td style="border: 1px solid #ccc; padding: 8px; text-align: center;">[CSC301_SCORE]</td><td style="border: 1px solid #ccc; padding: 8px; text-align: center;">[CSC301_GRADE]</td></tr>
                  <tr><td style="border: 1px solid #ccc; padding: 8px;">MTH 305</td><td style="border: 1px solid #ccc; padding: 8px;">Linear Algebra</td><td style="border: 1px solid #ccc; padding: 8px; text-align: center;">2</td><td style="border: 1px solid #ccc; padding: 8px; text-align: center;">[MTH305_SCORE]</td><td style="border: 1px solid #ccc; padding: 8px; text-align: center;">[MTH305_GRADE]</td></tr>
                  <tr><td style="border: 1px solid #ccc; padding: 8px;">GNS 301</td><td style="border: 1px solid #ccc; padding: 8px;">Entrepreneurship</td><td style="border: 1px solid #ccc; padding: 8px; text-align: center;">1</td><td style="border: 1px solid #ccc; padding: 8px; text-align: center;">[GNS301_SCORE]</td><td style="border: 1px solid #ccc; padding: 8px; text-align: center;">[GNS301_GRADE]</td></tr>
              </tbody>
          </table>

          <div style="margin-top: 30px; text-align: right;">
              <p><strong>Total Credit Units Registered:</strong> [TOTAL_CU]</p>
              <p style="font-size: 1.1em; color: #0B5FFF;"><strong>Semester GPA:</strong> [SGPA]</p>
          </div>
      </div>
    `,
  },
  {
    id: "TPL-003",
    name: "Primary School Report Card (Term 3)",
    content: `
      <div style="font-family: Verdana, sans-serif; max-width: 650px; margin: 0 auto; border: 3px double #FF7A59; padding: 25px; background-color: #FFF7F0;">
          <h1 style="text-align: center; color: #FF5634; margin-bottom: 5px;">Sunshine Primary School</h1>
          <h4 style="text-align: center; margin-top: 0; border-bottom: 1px solid #FF7A59; padding-bottom: 10px;">TERMINAL REPORT CARD - TERM 3, [YEAR]</h4>

          <div style="line-height: 1.6;">
              <p><strong>Pupil's Name:</strong> [PUPIL_NAME]</p>
              <p><strong>Class:</strong> Primary [CLASS_LEVEL]</p>
              <p><strong>Attendance:</strong> [ATTENDANCE_DAYS] / [TOTAL_DAYS] days</p>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-top: 25px;">
              <thead>
                  <tr style="background-color: #FFCC00;">
                      <th style="border: 1px solid #333; padding: 10px; text-align: left; width: 60%; color: #0B0B0D;">SUBJECT</th>
                      <th style="border: 1px solid #333; padding: 10px; text-align: center; width: 20%; color: #0B0B0D;">Score (%)</th>
                      <th style="border: 1px solid #333; padding: 10px; text-align: center; width: 20%; color: #0B0B0D;">Grade</th>
                  </tr>
              </thead>
              <tbody>
                  <tr><td style="border: 1px solid #333; padding: 8px;">Literacy (English)</td><td style="border: 1px solid #333; padding: 8px; text-align: center;">[LITERACY_SCORE]</td><td style="border: 1px solid #333; padding: 8px; text-align: center;">[LITERACY_GRADE]</td></tr>
                  <tr><td style="border: 1px solid #333; padding: 8px;">Numeracy (Maths)</td><td style="border: 1px solid #333; padding: 8px; text-align: center;">[NUMERACY_SCORE]</td><td style="border: 1px solid #333; padding: 8px; text-align: center;">[NUMERACY_GRADE]</td></tr>
                  <tr><td style="border: 1px solid #333; padding: 8px;">Basic Science</td><td style="border: 1px solid #333; padding: 8px; text-align: center;">[SCIENCE_SCORE]</td><td style="border: 1px solid #333; padding: 8px; text-align: center;">[SCIENCE_GRADE]</td></tr>
                  <tr><td style="border: 1px solid #333; padding: 8px;">Social Studies</td><td style="border: 1px solid #333; padding: 8px; text-align: center;">[SOCIAL_SCORE]</td><td style="border: 1px solid #333; padding: 8px; text-align: center;">[SOCIAL_GRADE]</td></tr>
              </tbody>
          </table>

          <p style="margin-top: 25px; border-top: 1px dashed #FF7A59; padding-top: 10px;"><strong>Teacher's Comment:</strong> [TEACHER_COMMENT]</p>
          <p style="text-align: right; margin-top: 10px;">Next Term Begins: [NEXT_TERM_START]</p>
      </div>
    `,
  },
];
