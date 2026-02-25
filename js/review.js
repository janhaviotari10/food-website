function getanupdate() {
    console.log("updating list...");
    tit = document.getElementById('username').value;
    desc = document.getElementById('desc').value;
    if (localStorage.getItem('itemsJson') == null) {
        itemJsonArray = [];
    } else {
        itemJsonArrayStr = localStorage.getItem('itemsJson');
        itemJsonArray = JSON.parse(itemJsonArrayStr);
    }

    tablebody = document.getElementById('tablebody');
    let str = `
    <div class="r-box">
    <img src="../images/review1.png" alt="">
    <h3>john deo</h3>
    <div class="r-stars">
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="far fa-star"></i>
    </div>
    <p>We have variety of products available, chef vardhak and gopal</p>
</div>
<div class="r-box">
    <img src="../images/review2.png" alt="">
    <h3>john deo</h3>
    <div class="r-stars">
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="far fa-star"></i>
    </div>
    <p>We have variety of products available, chef vardhak and gopal</p>
</div>
<div class="r-box">
    <img src="../images/review3.png" alt="">
    <h3>john deo</h3>
    <div class="r-stars">
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="far fa-star"></i>
    </div>
    <p>We have variety of products available, chef vardhak and gopal</p>
</div>`;
    itemJsonArray.forEach((element, index) => {
        str += `
        <div class="r-box">
                    <img src="../images/logo.jpg" alt="">
                    <h3>${element[0]}</h3>
                    <div class="r-stars">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="far fa-star"></i>
                    </div>
                    <p>${element[1]}</p>
                    <button type="button" class="btn1" onclick="deleted(${index})">delete</button>
                </div>
        `;
    });
    tablebody.innerHTML = str;

}

function update() {
    console.log("updating list...");
    tit = document.getElementById('username').value;
    desc = document.getElementById('desc').value;
    if (localStorage.getItem('itemsJson') == null) {
        itemJsonArray = [];
        itemJsonArray.push([tit, desc]);
        localStorage.setItem('itemsJson', JSON.stringify(itemJsonArray));
    } else {
        itemJsonArrayStr = localStorage.getItem('itemsJson');
        itemJsonArray = JSON.parse(itemJsonArrayStr);
        itemJsonArray.push([tit, desc]);
        localStorage.setItem('itemsJson', JSON.stringify(itemJsonArray));
    }

    tablebody = document.getElementById('tablebody');
    let str = `
    <div class="r-box">
    <img src="../images/review1.png" alt="">
    <h3>john deo</h3>
    <div class="r-stars">
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="far fa-star"></i>
    </div>
    <p>We have variety of products available, chef vardhak and gopal</p>
</div>
<div class="r-box">
    <img src="../images/review2.png" alt="">
    <h3>john deo</h3>
    <div class="r-stars">
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="far fa-star"></i>
    </div>
    <p>We have variety of products available, chef vardhak and gopal</p>
</div>
<div class="r-box">
    <img src="../images/review3.png" alt="">
    <h3>john deo</h3>
    <div class="r-stars">
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="far fa-star"></i>
    </div>
    <p>We have variety of products available, chef vardhak and gopal</p>
</div>`;
    itemJsonArray.forEach((element, index) => {
        str += `
        <div class="r-box">
                    <img src="../images/logo.jpg" alt="">
                    <h3>${element[0]}</h3>
                    <div class="r-stars">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="far fa-star"></i>
                    </div>
                    <p>${element[1]}</p>
                    <button type="button" class="btn1" onclick="deleted(${index})">delete</button>
                </div>
        `;
    });
    tablebody.innerHTML = str;

}
add = document.getElementById("add");
add.addEventListener("click", update);
getanupdate();
function deleted(item) {
    console.log("delete", item);
    itemJsonArrayStr = localStorage.getItem('itemsJson');
    itemJsonArray = JSON.parse(itemJsonArrayStr);
    itemJsonArray.splice(item, 1);
    localStorage.setItem('itemsJson', JSON.stringify(itemJsonArray));
    getanupdate();
}

