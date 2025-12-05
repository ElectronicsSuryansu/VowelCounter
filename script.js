const text= document.querySelector('#text');
const button= document.querySelector('.button');
button.addEventListener('click',vowelChecker);
const vowel= ['a','e','i','o','u'];
let vowels=0;



function vowelChecker(){
    let textlwr= text.value.toLowerCase();
    for(let i=0; i< textlwr.length; ++i)
    {
        if(vowel.includes(textlwr[i]))
        {
            ++vowels;
        }
    }
    const p= document.querySelector('p');
    if(vowels===0)
    {
        p.innerHTML=`no vowels found`;
    }
    else
    p.innerHTML=`the number of vowels are ${vowels}`;
    button.disabled= true;

}

