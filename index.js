// 要素を取得
const hamburger = document.getElementById('hamburger');
const hamburgerMenu = document.getElementById('hamburger-menu');

// ハンバーガーメニューのボタンを実装
hamburger.addEventListener('click',()=>{
  hamburgerMenu.classList.toggle('active')
});

// HTMLのLiを定義して取得
const liText = document.querySelectorAll(".li-text");


liText.forEach(element => {
    // リストをマウスオーバーすると赤に変わる
    element.addEventListener('mouseover',function(){
        element.style.color="#D04A79"
    });
    // リストをマウスアウトすると黒に戻る
    element.addEventListener('mouseleave',function(){
        element.style.color="#014E4A"
    });
});


// パンダをホバーすると笑顔になるやつ
const Panda = document.getElementById('panda');

Panda.addEventListener('mouseover',function(){
    Panda.src="./img/楽福庵パンダ笑顔.png";
});
Panda.addEventListener('mouseleave',function(){
    Panda.src="./img/楽福庵パンダ.png";
})


// 問い合わせ要素を取得
const Inquiry = document.getElementById('contact-button');
const formBox = document.getElementById('form-box');

// 問い合わせのボタンを押すとフォームがでてくる
Inquiry.addEventListener('click',()=>{
    formBox.classList.toggle('active')
});