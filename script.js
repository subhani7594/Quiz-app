function checkScore(){

let answers={
q1:"B",q2:"B",q3:"B",q4:"B",q5:"B",
q6:"C",q7:"B",q8:"B",q9:"C",q10:"B",
q11:"B",q12:"C",q13:"C",q14:"C",q15:"C",
q16:"B",q17:"B",q18:"B",q19:"B",q20:"A",
q21:"B",q22:"B",q23:"B",q24:"C",q25:"B"
};

let score=0;

for(let i=1;i<=25;i++){
let q=document.querySelector('input[name="q'+i+'"]:checked');
if(q && q.value===answers["q"+i]){
score++;
}
}

document.getElementById("result").innerHTML="Your Score: "+score+" / 25";

}
