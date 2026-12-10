const icecreamForm = document.getElementById('icecreamForm');
const icecreamContainer = document.getElementById('icecreamContainer');
const iceName = document.getElementById('iceName');
const category = document.getElementById('category');
const flavour = document.getElementById('flavour');
const price = document.getElementById('price');
const quantity = document.getElementById('quantity');
const iceImage = document.getElementById('iceImage');
const addIceBtn = document.getElementById('addIceBtn');
const updateIceBtn = document.getElementById('updateIceBtn');

// Database

let icecreamArr = [
    {
        iceName: "Chocolate Delight",
        category: "Chocolate",
        flavour: "Dark Chocolate",
        price: 120,
        quantity: 10,
        iceImage: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
        iceId: "101"
    },
    {
        iceName: "Strawberry Dream",
        category: "Fruit",
        flavour: "Fresh Strawberry",
        price: 100,
        quantity: 15,
        iceImage: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600",
        iceId: "102"
    },
    {
        iceName: "Vanilla Classic",
        category: "Classic",
        flavour: "Vanilla",
        price: 80,
        quantity: 20,
        iceImage: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=600",
        iceId: "103"
    }
];

if (localStorage.getItem('icecreamArr')) {
    icecreamArr = JSON.parse(localStorage.getItem('icecreamArr'));
}

// Save Data

function saveData() {
    localStorage.setItem('icecreamArr', JSON.stringify(icecreamArr));
}

// Create Functionality

function createList(arr) {

    let result = '';

    if (arr.length === 0) {
        icecreamContainer.innerHTML =
            `<div class="col-12">
                <h5 class="empty-message">No Ice Cream Found</h5>
            </div>`;
        return;
    }

    arr.forEach((ele) => {

        result += `
        <div class="col-lg-4 col-md-6 col-12">

            <div class="ice-card">

                <img src="${ele.iceImage}"
                    alt="${ele.iceName}"
                    onerror="this.src='https://placehold.co/600x400?text=Ice+Cream'">

                <div class="ice-content">

                    <h5>${ele.iceName}</h5>

                    <span class="category-badge">
                        ${ele.category}
                    </span>

                    <p><b>Flavour:</b> ${ele.flavour}</p>

                    <p><b>Quantity:</b> ${ele.quantity}</p>

                    <div class="ice-price">₹${ele.price}</div>

                    <div class="d-flex justify-content-between">

                        <button class="btn edit-btn" data-id="${ele.iceId}" onclick="onEdit(this)">
                            Edit
                        </button>

                        <button class="btn remove-btn" data-id="${ele.iceId}" onclick="onRemove(this)">
                            Remove
                        </button>

                    </div>

                </div>

            </div>

        </div>`;
    });

    icecreamContainer.innerHTML = result;
}

createList(icecreamArr);

// Add Functionality

function onIcecreamAdd(eve) {

    eve.preventDefault();

    let icecreamObj = {

        iceName: iceName.value,
        category: category.value,
        flavour: flavour.value,
        price: Number(price.value),
        quantity: Number(quantity.value),
        iceImage: iceImage.value,
        iceId: crypto.randomUUID()

    };

    icecreamArr.push(icecreamObj);

    saveData();

    createList(icecreamArr);

    icecreamForm.reset();

    Swal.fire({
        title: 'Ice Cream Added Successfully!',
        timer: 2000,
        icon: 'success'
    });
}

// Edit Functionality

function onEdit(ele) {

    let EDIT_ID = ele.dataset.id;

    let EDIT_OBJ = icecreamArr.find(ice => {
        return ice.iceId === EDIT_ID;
    });

    iceName.value = EDIT_OBJ.iceName;
    category.value = EDIT_OBJ.category;
    flavour.value = EDIT_OBJ.flavour;
    price.value = EDIT_OBJ.price;
    quantity.value = EDIT_OBJ.quantity;
    iceImage.value = EDIT_OBJ.iceImage;

    addIceBtn.classList.add('d-none');

    updateIceBtn.classList.remove('d-none');

    iceName.setAttribute('data-edit-id', EDIT_ID);
}

// Update Functionality

function onIcecreamUpdate() {

    let UPDATE_ID = iceName.getAttribute('data-edit-id');

    let UPDATED_OBJ = icecreamArr.find(ice => {
        return ice.iceId === UPDATE_ID;
    });

    UPDATED_OBJ.iceName = iceName.value;
    UPDATED_OBJ.category = category.value;
    UPDATED_OBJ.flavour = flavour.value;
    UPDATED_OBJ.price = Number(price.value);
    UPDATED_OBJ.quantity = Number(quantity.value);
    UPDATED_OBJ.iceImage = iceImage.value;

    saveData();

    icecreamForm.reset();

    updateIceBtn.classList.add('d-none');

    addIceBtn.classList.remove('d-none');

    iceName.removeAttribute('data-edit-id');

    createList(icecreamArr);

    Swal.fire({
        title: 'Ice Cream Updated Successfully!',
        timer: 2000,
        icon: 'success'
    });
}

// Remove Functionality

function onRemove(ele) {

    let getconfirm = confirm('Are you sure?');

    if (getconfirm) {

        let REMOVE_ID = ele.dataset.id;

        let removeIndex = icecreamArr.findIndex(ice => {
            return ice.iceId === REMOVE_ID;
        });

        icecreamArr.splice(removeIndex, 1);

        saveData();

        createList(icecreamArr);

        Swal.fire({
            title: 'Ice Cream Removed Successfully!',
            timer: 2000,
            icon: 'success'
        });
    }
}

// Event Listeners

icecreamForm.addEventListener('submit', onIcecreamAdd);

updateIceBtn.addEventListener('click', onIcecreamUpdate);

