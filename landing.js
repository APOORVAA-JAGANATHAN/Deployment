const con = document.getElementById('container')
const arr=["BKGH.png",
    "Evil.jpg",
    "NUN.jpg",
    "NUN3.jpg"
]

let i=0;
let next=()=>{
    i++;
    if(1==4)
    {
     i=0;
    }
   con.style.backgroundImage= `url('${arr[i]}')`;
     i++;
}

 let prev=()=>{
    //  i--;i=-1
     if(i==-1)
 {
        i=5;
 }
  con.style.backgroundImage=`url('${arr[i]}')`;
    }
let change=(a)=>{
    con.style.backgroundImage=`url('${arr[a]}')`;
}