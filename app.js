// --- Firebase Configuration ---
const firebaseConfig = {
  apiKey: "AIzaSyDiVUeaqaRxPCmwpVINaM7bUktIx7YCfh0",
  authDomain: "krishi-mitra-e0e8a.firebaseapp.com",
  databaseURL: "https://krishi-mitra-e0e8a-default-rtdb.firebaseio.com",
  projectId: "krishi-mitra-e0e8a",
  storageBucket: "krishi-mitra-e0e8a.firebasestorage.app",
  messagingSenderId: "456160393615",
  appId: "1:456160393615:web:128138ec697cec9f16b3fa",
  measurementId: "G-RSM0PM7Z4F"
};
// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// --- App Data ---
const CORRECT_OTP = '123456';
let cart = [];
const products = [
    { id:1,name:'High-Yield Paddy Seeds',price:950,description:'Genetically superior paddy seeds.',img:'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.3KWe3EPqlNDEOfnbe_KRWAHaE8%3Fcb%3D12%26pid%3DApi&f=1&ipt=ca80f89b34797acd69faef64bdf0b1a3c380a92a9fe62d3ab5b87578078910cf&ipo=images'},
    { id:2,name:'Organic Fertilizer (20kg)',price:1800,description:'Environmentally friendly fertilizer.',img:'data:image/jpeg;base64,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'},
    { id:3,name:'Handheld Tiller',price:3500,description:'Durable ergonomic tiller.',img:'data:image/jpeg;base64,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'},
    { id:4,name:'Pesticide Spray Pump',price:1200,description:'Manual pump for pesticide application.',img:'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMQEhUQEBIWFRUSEBAVFRUVFRUPEBcQFRcWFxURFRUYHSggGBolGxUVITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGw8QGy0mHyUtLS8tLSsvKy0tLS01Ky0tLS4tLS0uLS0rLS0tLSstKystKy0tLS0tLSstLS0tLTctLf/AABEIAOIA3wMBIgACEQEDEQH/xAAcAAEAAQUBAQAAAAAAAAAAAAAABwIDBAUGAQj/xABLEAACAQMABQcGCgYHCQAAAAAAAQIDBBEFBhIhUQcTMUFxgZEiMlJhobIIFCMkQpKxwdHhNGJjcnOzFiVkdIKDoxUXM0NlosLw8f/EABoBAQACAwEAAAAAAAAAAAAAAAABAgMEBgX/xAAwEQEAAgEBBgIJBAMAAAAAAAAAAQIDEQQFEiExQVFxFSIjMjNhgaGxExSR8CRCUv/aAAwDAQACEQMRAD8AnEAAAAAAAAxdJX8LeDqVM4XBZeeBlFM4prDWU+p70Exprzcb/vBpt+TSeOpymovwSf2nkeUGG7apPG7zZqT8GkR7pmNSjXnTlmGJPCaW5N7sFnRfOVK0IQ2ptyXk9Oe3H2mh+vk4uF03o7Zf0+Ptpr1Tpo+8jXpqpBNKXpLDMkpgt3Dd0FRvuZnryAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAADn9fNGRubG4g3stUZzjNedGdNbaw+7D9TZo+RmzdPR+ZtupK4rbed7WGoqOetYSfedFrnKSsLrYzn4tWSwsvLi1nHec7yOSfxKcW8qN1V2XhqLi1F7m1v35J0jTVPFOmnZ3gAIQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA12sVxzVrXqNZ2aFV4fQ3svCZouS+vtWWz1069aL475c4m+6Zuda7XnrO5p7/ACreslje87Lawu1Gj5K7F0rJuTk5VLivJ7ScHulza3P1QT7y3YdiACoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABpdJ62WVtUdG4uYU5pJuMsrCe9NvGEBtbmSUJNtJKMst7ljHWRfYT0nd3F1Ss7pU4W9xJJTw4pSbxFeS31PxOy1tuqlSlUtraCqzlRk6i2tnYpyWFjjJ78LgmYXJ5ZuHx2q1jnr+rsvqcIYjlera2i0TpGqEfXWs2krW9nb1r1J0pLblKMZ2+GoyWEopvdJcOhnSaN5V4qCjc28nUS8qVJx2H+tsyacc46N5Fmn1Vp39zTrzdWpGvNSlnaTWcx87fujhdxq9I3UotOO1Hjhpe1GzFKzXWYV1T9q7yk297dqyp0qkZuEpZk6bilFZaaUmztjRanaJVvaUIyjB1FQhtzisuUmst7TWWb01Z015LgAIAAAAAAAAAAAAAAAAAAAAAAAAA+duV26g9I3OHt7MaKlFPEdpU45jJr/AOn0SfPXLTSxf3DisZoUW8cdnGXjr3IyYveRKbNBaMjbWuym5SnDbqVJb5TqOKzJvf1JJcEkNU44t3/eLr+dUMu1lm2i+NvF+MDF1U/R/wDOuf51QolAGvK/rW8/jv3YnOaUe/uZ0fKA8aWu1+2XuROa0k967DepHqwxT1fWOif+BS/g0vdRlmHoZ/N6P8Cl7qMw0GUAAAAAAAAAAAAAAAAAAAAAAAAAAAgTlg339wv7PQ91k9kN8ulCMLixqKKXPTlCq1u24RnRxCfFJSl4syY50siUm6DntWFCXGzpP/SRhWd67ewqVorLg7uST6M87Ux7Te1KcYUnGKUYxptKKWIqKWEkl0LBCmk9MXM6s7VVJczCpW8iL2YtOpJ+VjfLe+s2dj2WdotpHbnPkwbRmjFXViXVnSuq07ivFupUe1OSbWXjhnduSMe70Ha9PNt9spfibC0tH1zl3peHQVXVtuXlvwi/uOkjFiidNHgTnv14pSLqDp11qUqdWUU6DhGLbUW4Y3J9mz0m80pp23toqVWqltZ2UvLk8b3hIiHRthzkXHe2nvaScnnoz0LwLek9HbGMtrEZPDWzJ9mDzL7txXzT62keGjfpt94pEaa/NJFXX+1XmqpL/CkvtMd8oVLqpS75YfukRxqxb3bX1mXljg+j0n4G36Fwx11Unbss9J+yWafKFQ+lTmuzEvwM+GudpKDmp700thrE3JrKSXYQlOphpeV0r6TNrG0xF1NpNrZx1roSzJ9xjy7nw105zB+/yxHaUkPXdt+TRWOrM3n3S4tbqnTzUfrP8CO7ec+Ee6RsFUnjcuv0vyKW3dhr2+7U/f7T4/h2M9cpx6aMfrtf+Jn6K1sp1pqnKLpyk8Ry1KLfDO7DI6vKlT0V9bJifLZTjiLW9S3tp9Kxv3ETu3FanLlK+PeG0ReOKdY+icgc1yf6Tq3NopV23UhUnCTeE/JxjOOvDOlPByUnHeaT2dDS0WrFoAAUWAAAAAAAAAAAIh+EHujYz9GtW+ym/uJeIk+EXutLaS6riou50pP7i1OqJSrcvMJfuS+wguUHG7rSSeJTqYeN2ecnlE415fJSf7J+6RzrHZQjZUKsIqM5XFZSmliTTlWeHx3o9Hdmb9PJw6e9yaW30m2KZjs57nZcS9CbMGLn6fii+p1OMX3HR2q5vRsKNXHUim+pupHycdafHtLEak+EfsDrS9GPi/wMPDMTrC8XmOTAhoaS6vYXFoqXovwMr4xP0V9b8j13M/RX1vyMs5MieOGL/saT3pPPYbDR9B01ifUuh8Sx8ZnnzV9b8j3nZ+jHxf4FLzktGkk2hmbXqXgjGuKr6tx461ThH2/gWa058I+1kVpzUtzeKo+LGWyztVPSS7EUNT65vu3GXhViOaROS7a5ispJr51JrO7c4x3+w7Q12r9pClb01CKjmnCTx1ycVmT4s2Jx+0ZIyZbWjvLrsNODHFQAGFlAAAAAAAAAAAIm+EYvmNB8Lt/yqhLJFvwh4Z0dSfC7j7adRE16iQ6dTatlL0rdPxhk0tHRcbrR6pz6U60otdKmp1MP2td5tNGv5lT/ALnT/loo1cXzSP8Ane/MtW015x4q2rFo0lENOafQX0zCUetGVSnles7WY5auPtGkstApgxkxqzD1njQGRojQiXEWoveXFIiUqmWKv3F3bMerImsEraZsNXNHxurmFGT8lqUpY6dmKzjv6DVzn1I6Hk7h88XqpVfuRTa7TXBa0ddGxslItmrE+KU4QUUklhJJJepdCKgDjnWAAAAAAAAAAAAAARr8ICP9Vp8Lqj7YzX3klEecvEM6Jn6ri3f/AHY+8mOo6jQVTa0dQlxsaT/0kXdV/wBFh/m/zJmv1SqZ0RbS/wCm0X/oo2Gqv6LT7av8yZPZCHJbpNcJS+0qiU13ic/VUn7zKonb09yHH5fell0nuRXhstUnuK1IxzCqrZPdko2ypzISKO8rcWUKoeuZA8mWKz3FyRar9Beqssc6nk4Wbx+qhU96ByrZ1vJjHNzUfCg/bOH4GDeHLZr+Tc2GPb1SaADkHUAAAAAAAAAAAAAAcRyzWvOaIuMfQ5mp3RqQb9mTtzj+VC/jCynQnjFzGdJt/RTWNpcWm0NdOa1KTeeGGFq/pKNPV2lWc1FQ0bs7Weiag6cV27WF2mRyR6U+MaPipVNupSq14VOKk6kpxXQvoyi+8jK31ioUNDXGipbdSXOSVGSWYbEpQqbcpLctme3u9SOt5AJJW91BLouYSzxUqccLu2faXiPU1VtHDbSXN36xWqrhWq++zyA0p+kV/wC8VvfkKbO3p8Os/KHH5ffnzZlLoKkiiky5kxyo9PJM9R5PBVLyMkXMItor2ghTIsVugv5Me4ZevUY7R2XJdH5es+FGK8ZfkcazuOS1fKV3+pS+2RrbznTZrfT8t7d8e3r/AHskMAHIulAAAAAAAAAAAAAAj7lostqzVfO6jUipR9KM5RXndW9LxJBOT5VHFaLudr0YY/f247K8Sa9UxMxzh87xqbcKy56VOMFHmqbUp86pTw45TxDC35fSS18H5/J3f8Wh7kiILO5gvjEZ4zK1Sp5WXzvP0X5PB7HOd2SXvg/+ZefxaHuzNi/uSx92g0z+k11wuK/vyPKL3FesKxeXK/tFX3mUU0dji+FXyj8OVyx7S3nLLhHcVJFNLoKjHLFpo9CiOo9QTLzB6GGwQ8kWayL7LNYmvVDGkd5yWR3136qK984WSO+5LV5Nf96l9kjU3rP+NP0/L0N3R7ePq7sAHJuiAAAAAAAAAAAAAAjLl20g42tG2jvlXr5wulxprox+9KBJpFWtNJXusFtQk1zdpRjWqZ6E4t1H4vmS1euqJQ7rLoOpY3kraq05QjBtx83y4Rluz2tdxLXIHUUKN7OTwo1KTb4JRm2/A57lztqM7ujd0K1ObnT5qrCE4znGUMuM2k9yak1/hRg6i6w07e0vbR55255vm8LydhZjUzLqaT6DYx0nLpWO8qXtFebY6buY1rmtVhnZqVZTjnc9mW9Cj0GFCLXT6jMonZxWK0isdocteeK8z4syn0FWCmn0FWTDLGHoYIJD08AIC3WLparkx1FiSJB5Lo/J1n+0gvCP5kdzkSHyW1FzVZZ385F468bOM+w0t7RP7afOHpbu+M7gAHKvfAAAAAAAAAAAOc1g11tbOaotyrXD823oRdeu+2K81euTRi6dv693cS0dZT5rm4RldXKWZU4z8yjSzu52Sy89SNrq9q1bWEXG3ppOW+dSXl1qkuuVSo98myRooVtMXu+MKWj6Ta8/51eOPX5K8iD7c4Nbo3k4jc3F1daUjzkqlxPmoKo9h26SUHPZxltJLH6pI4GojvX/AFUsbXRdy7e2oUZKnBqahGM8xnFqKm1nL6Fv6yKNAauQq2dTSCrtVKF1CmqaSlHDSblLrWcvGOBPHKLbxqaNuoykopUJTy+jMMTS73FLvI50boR2ug41G8u8uaVfGMbMJQxCPhFPvNvYueSsfOGHPypM/KWDO7Tjs7KeV1Lr+4xqKa6S1RZfUjsopFejlpmZZsGuJXj1rxRhRkXEzFNBkZ/9yetrijEixb85Uqc3ThKbST8lZ8X1buspk9SOKV8WKcluGGbHHWyppcTXUKktqVOSacMZytl+tNdW8v7RFY4o1iUXrNJ4ZZO7iY9drqZ4y3IvWujH1ax3tOUnHnY5T3rOHnvNpouwjWlGk61SlzlSGKtKWxVhLOE4v2d5xMrGTlLEM5nN568N8Te6HjdwqUlCKlJThspuL+UytlNtLdnBrZ8l747UvXk9XHirS1bUslm2tNMWW5VaWkKS6qnzW7UfVNZjN9uDodA6ep3aklGdOrTeKlGrHYqwfZ1rg1uOV+NaxT3KhY08vznKcsLsUmbjV3QN1Cs7u/uY1avN83GNKCpUoxby/XJ9pycx4vb1dQACiQAAAAAAAHDai3kY3ukbWo8V3eyqpPc50XFKLjxSSXijuTlNcdR6WkJRrwqSt7mmsQr090sLoUllbS701npNDbUdY7V7G3a3cF0SfkVGv1suO/vZPUSSDhrzSOnN0aNpbvMU5SlJRUZPpjjnXtJcSxLVzSt7uvb2NCk0tqnb7pS4raSWO9yXqGgr1n0j/tOvHRNrLahtKd5Vi8xhSg880mvpNrHb2PG81v0FK5tPi9DEXCVNwj0R2YJpQXDc/YZ2gNA0LGlzNtBRjucn0zlLGNqT639nUbMtTJNLRavWFbVi0TWUD3ui61u9mtTlD1yWIvsl0PuLCRPtSmpLEkmn0prK8DS3mqVnV3uiovjDNP2R3ew93Fvvlpkr/Dycm65/0t/KIInuSUaWolqnl85JcHPC9iTK56i2j+jNdk395m9M4PCWL0Zl8YRWjYaK0g6O0svEurqzxJB/oFaftPrr8B/QO1/afXX4Fb712e8cNolNd356zrEwj7SF7z0trr4/cYSRKK1FtOE/r/kVx1KtF9CT7ZyIrvbBSNKxP9+qJ3bmtOszCLSloluGqVmv+Sn2ym/vLcdTbNS2ubb/AFXOTiu7I9M4v+Z+x6KyeMImp0HJ7MItt9UVl+COr1a1NuHVp1qq5uEJxniW+o9l5S2ervJHtLKnSWzSpxgv1YqPjjpL5p5975MlZrSNIbmHd9aTFrTqAA8h6IAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//Z'}
];

// --- Initial Screen ---
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(()=> showScreen('auth-screen'),3000);
});

// --- Screen Management ---
function showScreen(id){
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const screen = document.getElementById(id);
    if(screen) screen.classList.add('active');

    const navBar = document.getElementById('mobile-nav');
    if(['loading-screen','auth-screen','otp-screen'].includes(id)) navBar.classList.add('hidden');
    else navBar.classList.remove('hidden');

    if(id==='marketplace-screen') renderProductList();
    else if(id==='cart-screen') renderCart();
    else if(id==='checkout-screen') updateCheckoutSummary();
}

// --- Auth Functions ---
function showLogin(){ 
    document.getElementById('signup-form').style.display='none'; 
    document.getElementById('login-form').style.display='block'; 
}
function showSignup(){ 
    document.getElementById('login-form').style.display='none'; 
    document.getElementById('signup-form').style.display='block'; 
}

// --- Firebase Signup ---
function handleSignup(){
    const name = document.getElementById('signup-name').value;
    const number = document.getElementById('signup-number').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;

    if(!name || !number || !password || !confirmPassword){
        alert("Please fill all required fields!");
        return;
    }
    if(password !== confirmPassword){
        alert("Passwords do not match!");
        return;
    }

    db.ref('users/' + number).get().then(snapshot => {
        if(snapshot.exists()){
            alert("User already exists! Please login.");
        } else {
            db.ref('users/' + number).set({
                name,
                number,
                email: email || "",
                password
            }).then(()=>{ showScreen('otp-screen'); }).catch(err => console.error(err));
        }
    }).catch(err => console.error(err));
}

// --- Firebase Login ---
function handleLogin(){
    const id = document.getElementById('login-id').value;
    const password = document.getElementById('login-password').value;

    if(!id || !password){ alert("Please enter your credentials!"); return; }

    db.ref('users/' + id).get().then(snapshot => {
        if(snapshot.exists()){
            const user = snapshot.val();
            if(user.password === password){ showScreen('otp-screen'); }
            else { alert("Incorrect password!"); }
        } else { alert("User not found! Please sign up first."); }
    }).catch(err => console.error(err));
}

// --- OTP Verification ---
function verifyOtp(){
    const otp = document.getElementById('otp-input').value;
    const msg = document.getElementById('otp-message');
    msg.textContent = '';
    if(otp === CORRECT_OTP) showScreen('dashboard-screen');
    else msg.textContent = 'Invalid OTP. Please try again. (Hint: 123456)';
}

// --- Logout ---
function logout(){ cart=[]; updateCartCount(); showScreen('auth-screen'); showLogin(); }

// --- Marketplace ---
function renderProductList(){
    const list=document.getElementById('product-list');
    list.innerHTML='';
    products.forEach(p=>{
        const card=document.createElement('div'); card.className='product-card';
        card.onclick=()=>viewProduct(p.id);
        card.innerHTML=`<img src="${p.img}" alt="${p.name}"><h4>${p.name}</h4><p class="price">Rs. ${p.price.toFixed(2)}</p><p>${p.description.substring(0,40)}...</p>`;
        list.appendChild(card);
    });
}
function viewProduct(id){
    const product=products.find(p=>p.id===id);
    if(!product) return;
    const container=document.getElementById('product-detail-container');
    container.innerHTML=`
        <img src="${product.img}" alt="${product.name}">
        <div class="detail-content">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p class="price">Rs. ${product.price.toFixed(2)}</p>
            <div style="display:flex;gap:10px;align-items:center;margin-bottom:15px;">
                <label>Quantity:</label>
                <input type="number" id="detail-qty" value="1" min="1" style="width:80px;">
            </div>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>`;
    showScreen('product-detail-screen');
}

// --- Cart Functions ---
function addToCart(id){
    const product=products.find(p=>p.id===id);
    const qty=parseInt(document.getElementById('detail-qty').value)||1;
    const index=cart.findIndex(i=>i.id===id);
    if(index>-1) cart[index].qty+=qty; else cart.push({...product,qty});
    updateCartCount();
    alert(`${product.name} added to cart.`);
    showScreen('marketplace-screen');
}
function updateCartCount(){
    document.getElementById('cart-count').textContent=cart.reduce((acc,i)=>acc+i.qty,0);
}
function renderCart(){
    const list=document.getElementById('cart-items-list'); list.innerHTML='';
    if(cart.length===0){ list.innerHTML='<p>Your cart is empty!</p>'; return; }
    cart.forEach((item,index)=>{
        const div=document.createElement('div'); div.className='cart-item';
        div.innerHTML=`<span>${item.name} (x${item.qty})</span>
        <span class="cart-item-controls">
        <button onclick="changeQty(${index},-1)">-</button>
        <button onclick="changeQty(${index},1)">+</button>
        <button onclick="removeItem(${index})"><i class="fas fa-trash"></i></button>
        </span>`;
        list.appendChild(div);
    });
    updateCartSummary();
}
function changeQty(index,delta){
    cart[index].qty+=delta; if(cart[index].qty<1) cart.splice(index,1);
    renderCart(); updateCartCount();
}
function removeItem(index){ cart.splice(index,1); renderCart(); updateCartCount(); }
function updateCartSummary(){
    const summary=document.getElementById('cart-summary');
    const subtotal=cart.reduce((acc,i)=>acc+i.price*i.qty,0);
    summary.innerHTML=`<h4>Subtotal: Rs. ${subtotal.toFixed(2)}</h4><h4>Total: Rs. ${(subtotal+150).toFixed(2)}</h4>`;
}

// --- Checkout ---
function navigateToCheckout(){ if(cart.length===0){ alert("Cart is empty!"); return; } showScreen('checkout-screen'); }
function updateCheckoutSummary(){
    const subtotal=cart.reduce((acc,i)=>acc+i.price*i.qty,0);
    document.getElementById('checkout-subtotal').textContent=`Rs. ${subtotal.toFixed(2)}`;
    document.getElementById('checkout-total').textContent=`Rs. ${(subtotal+150).toFixed(2)}`;
}
function placeOrder(){
    if(cart.length===0){ alert("Cart empty!"); return; }
    const total=cart.reduce((acc,i)=>acc+i.price*i.qty,0)+150;
    document.getElementById('conf-total-amount').textContent=`Rs. ${total.toFixed(2)}`;
    const orderId='KM'+Math.floor(Math.random()*1000000);
    document.getElementById('conf-order-id').textContent=orderId;
    cart=[]; updateCartCount();
    showScreen('confirmation-screen');
}
