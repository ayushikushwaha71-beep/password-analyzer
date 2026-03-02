const students = [
    {name:"Ayushi", marks:85},
    {name:"Riya", marks:42},
    {name:"Aman", marks:76},
    {name:"Kunal", marks:35}
];

const showResults = () => {

    const output = document.getElementById("output");

    const allStudents =
        students.map(({name, marks}) =>
            `${name} scored ${marks}`
        );

    const passed =
        students.filter(student => student.marks >= 50);

    const passedNames =
        passed.map(s => s.name);

    output.innerHTML = `
        <h3>All Students</h3>
        ${allStudents.join("<br>")}

        <h3>Passed Students</h3>
        ${passedNames.join(", ")}
    `;
};