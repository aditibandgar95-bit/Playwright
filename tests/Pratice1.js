function uniqueElement(){

     let arr=[1, 2, 3, 2, 4, 3, 5, 1, 6, 5, 4, 7];
     let unique=[];
     for(let i=0;i<arr.length;i++){
        let isDuplicate=false;
        for(let j=0;j<unique.length;j++){
            if(arr[i]==unique[j]){
                 isDuplicate=true;
                 break;

            }

        }
        if(!isDuplicate){
            unique.push(arr[i])
        }
     }
     console.log(unique);
}
uniqueElement();

function secondLarget(){
    let arr=[45, 89, 23, 89, 56, 12, 78, 34];
    let larget=-Infinity;
    let secondLargest=-Infinity;
    for(let i=0;i<arr.length;i++){
        if(arr[i]>larget){
            secondLargest=larget;
            larget=arr[i]

        }else if(arr[i]>secondLargest && arr[i]!==larget){
                secondLargest=arr[i]
        }

    }
    return secondLargest;
}
console.log(secondLarget())

function reverseArray(){
    let arr=[1,2,3,4,5];
    let start=0;
    let end= arr.length-1;
    while(start < end){
        let temp=arr[start]
         arr[start]=arr[end];
         arr[end]=temp
         start++;
         end --
    }
    return arr;
}
console.log(reverseArray());
function missingNumber(){
    let arr=[1, 2, 3, 5, 6, 7, 8];
    let missingNumber=0;
    for(let i=0;i<arr.length;i++){
        if(arr[i+1]!==arr[i]+1){
            missingNumber=arr[i]+1;
            console.log(missingNumber);
            break;
        }

    }
    
}
missingNumber();
function Dupliacte(){
    let arr= [1, 2, 3, 2, 4, 5, 3, 6, 1, 7, 5];
    let duplicate=[];
    for(let i=0;i<arr.length;i++){
        for(let j=i+1;j<arr.length;j++){
            if(arr[i]===arr[j]){
                if(! duplicate.includes(arr[i])){
                    duplicate.push(arr[i])
                    break;
                }
            }

        }

    }
    console.log(duplicate)
}
Dupliacte();
function meregerArray(){
 let arr1 = [1, 3, 5, 7, 9];
 let arr2 = [2, 4, 6, 8, 10];
 let merge=[];
 let i=0;
 let j=0;
 while(i<arr1.length && j<arr2.length){
     if(arr1[i]<arr2[j]){
        merge.push(arr1[i])
        i++;
     }else {
            merge.push(arr2[j]);
            j++;
     }

 }
    while(i<arr1.length){
            merge.push(arr1[i]);
            i++;
    }
    while(j<arr2.length){
            merge.push(arr2[j])
            j++
    }
    console.log(merge);
}
meregerArray()

function AdditionOfNumbers(){
    let number=2345;
    let sum=0

    while(number>0){
        let digit=number%10;
         sum=sum+digit;
         number=Math.floor(number/10);

    }
    console.log(sum);
}
AdditionOfNumbers();

function FactorialNumber(){
    let number=5;
    let factorialNumber=1;
    for(let i=1;i<=number;i++){
        factorialNumber=factorialNumber*i;
        console.log(factorialNumber);

    }
}
FactorialNumber();

function FibonacciSeries(){
    let number=10;
    let firest=0;
    let second=1;
    console.log(firest);
    console.log(second);
     for(let i=3;i<=number;i++){
               let next=   firest+second;
                  firest=second;
                  second=next;
                  console.log(next)
     }
}
FibonacciSeries();
function amstrongNumber(){
    let number=153;
    let sum=0;
    let orignal=number;
    while(number>0){
        let digit=number%10;
          sum=sum+(digit*digit*digit)
            number=Math.floor(number/10)
    }
    if(orignal==sum){
        console.log("This is the amstrong number");

    }else{
        console.log("This is not amstrong number");
    }
}
amstrongNumber();

function CheckPositiveOrNegativeExample(){
    let number=-10;
    if(number>0){
        console.log("This is thepostiveNumber");
    }else{
        console.log("this is the negative number");
    }
}
CheckPositiveOrNegativeExample();

function LeapYear(){
    let year=2024
    if(year%4===0 && year%100!==0 || year%400===0){
        console.log("This is the leap year")
    }else{
        console.log("This is the not leap Year")
    }
}
LeapYear();

function palindrom(){

    let number=121;
    let orignal=number;
    let revesre=0
    while(number >0){
        let digit=number%10;
        revesre=revesre*10+digit;
        number=Math.floor(number/10)
    }
    if(orignal===revesre){
        console.log("This is the palindrom number");
    }else{
         console.log("This is the Not palindrom number");
    }
}
palindrom();

function SwappingTwonumber(){
    let a=10;
    let b=20;
     console.log("before a",a);
     console.log("before b",b);

    a=a+b;
    b=a-b
    a=a-b
    console.log("after a",a);
     console.log("after b",b);

}
SwappingTwonumber();
function swapThrid(){
    let a=10;
    let b=20;
    let temp=a; 
      a=b
      b=temp
      console.log(a);
      console.log(b)
}
swapThrid();

function prime(){
    let number=17;
    let isPrime=true;
    if(number>0){
        isPrime=false

    }else{
        for(let i=2;i<number;i++){
            if(number%i===0){
                isPrime=false;
                break;
            }

        }
    }
    if(isPrime){
        console.log("this is the primr number");
    }else{
        console.log("This is not prime number");
    }
}
 prime()

 //18  ReverseString  const str = 'Hello good evening';
 function reverseStrig(){
    const str = 'Hello good evening';
    let revsre=''
    for(let i=str.length-1;i>=0;i--){
            revsre=revsre+str[i]
    }
    return revsre;
 }
 console.log(reverseStrig());
 ////19 Reverse words in a string
 function reverseWords(){
     const str = 'Hello good evening';
     let words=str.split(' ');
     let reverse='';
     for(let i=words.length-1;i>=0;i--){
            reverse=reverse+words[i]+' '
     }
     return reverse;
 }
  console.log(reverseWords());

  //20FirstCharOfEachWord
  function FirstCharOfEachWord(){
    const str = 'Hello good evening';
    let words=str.spli(' ');
    let result=' '
    for(let i=0;i<words.length;i++){
            result=result+words[i][0]
    }
    console.log(result);
  }
  FirstCharOfEachWord();