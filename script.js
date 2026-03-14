document.addEventListener("DOMContentLoaded", ()=>{
    Students.forEach(student => {
        let col5 = document.createElement("div")
        col5.classList.add("col-5")
        col5.innerHTML = `
        <a href="singlepage.html?id=${student.id}" style="text-decoration: none;">
            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4 d-flex align-items-center">
                        <img src="${student.rasm}" class="img-fluid rounded ms-3" alt="...">
                    </div>
                    <div class="col-md-8">
                        <div class="card-body ms-3">
                            <p class="card-text">${student.kurs}</p>
                            <h5 class="card-title">${student.fio}</h5>
                            <p class="card-text">${student.group}</p>
                            <p class="card-text">
                                <small class="text-body-secondary">O'quvchi haqida -></small>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </a>
        `
        document.querySelector(".row").append(col5)
    })
})