/* Department data: lecturers and course materials.
   To add something, copy one { ... } block and change the text. Dates are written day/month/year. */
window.ULK_DEPT_DATA = {
  "finance": {
    lecturers: [
      { name: "Dr TWAGIRIMANA Emmanuel", course: "Advanced Corporate Finance", started: "05/12/2026" }
    ],
    materials: [
      { title: "Advanced Corporate Finance", files: [
        { name: "Advanced Corporate Finance Module", url: "finance-advanced-corporate-finance-module.pdf", meta: "259 slides · 3.1 MB" },
        { name: "Individual Assignment through eLearning (20 marks)", url: "finance-acf-individual-assignment-20-marks.pdf", meta: "2 pages · 105 KB" },
        { name: "Group Assignment (30 marks)", url: "finance-acf-group-assignment-30-marks.pdf", meta: "1 page · 61 KB" }
      ] }
    ]
  },
  "project-management": { lecturers: [], materials: [] },
  "hrm": { lecturers: [], materials: [] },
  "procurement": { lecturers: [], materials: [] },
  "accounting": { lecturers: [], materials: [] },
  "marketing": { lecturers: [], materials: [] }
};
