function toggleSidebar() {
    const sidebar = document.getElementById("mySidebar");
    const main = document.getElementById("main");
    

    sidebar.classList.toggle("collapsed");
    main.classList.toggle("expanded");
}
const modules = [
    { name: "Algebra 2", coeff: 3, credit: 3, td: 14, exam: 10 },
    { name: "Calculus 2", coeff: 3, credit: 6, td: 16, exam: 11 },
    { name: "Structure machine", coeff: 4, credit: 6, td: 8, exam: 6 },
    { name: "Algorithmique", coeff: 4, credit: 6, td: 10, exam: 3 },
    { name: "Logique Mathematique", coeff: 3, credit: 3, td: 16, exam: 15 },
    { name: "Probabilities", coeff: 4, credit: 4, td: 18, exam: 14 },
    { name: "Tce", coeff: 1, credit: 2, td: 14, exam: 12 }
];

function calculateMarks() {
    const tableBody = document.getElementById('tableBody');
    let totalWeightedMoyenne = 0;
    let totalCoeff = 0;

    tableBody.innerHTML = ""; 

    modules.forEach(m => {
   
        const moyenne = (m.td * 0.4) + (m.exam * 0.6);
        const status = moyenne >= 10 ? "PASSED" : "FAILED";
        const statusClass = moyenne >= 10 ? "passed-bg" : "failed-bg";


        totalWeightedMoyenne += (moyenne * m.coeff);
        totalCoeff += m.coeff;

        const row = `
            <tr>
                <td>${m.name}</td>
                <td>${m.coeff}</td>
                <td>${m.credit}</td>
                <td>${m.td}</td>
                <td>${m.exam}</td>
                <td><b>${moyenne.toFixed(2)}</b></td>
                <td><span class="status-pill ${statusClass}">${status}</span></td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });

    const finalAvg = totalWeightedMoyenne / totalCoeff;
    document.getElementById('generalAverage').innerText = finalAvg.toFixed(2);
    
    const genStatus = document.getElementById('generalStatus');
    genStatus.innerText = finalAvg >= 10 ? "PASSED" : "FAILED";
    genStatus.className = `status-badge ${finalAvg >= 10 ? "passed-bg" : "failed-bg"}`;
}

window.onload = calculateMarks;

function toggleSidebar() {
    document.getElementById("mySidebar").classList.toggle("collapsed");
    document.getElementById("main").classList.toggle("expanded");

}
