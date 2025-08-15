function interst()
{
            principal=parseFloat(prompt("enter principal value"));
            rate= parseFloat(prompt("enter rate value"));
            time= parseFloat(prompt("enter time value"));
            si= (principal*rate*time)/100;
            document.writeln(`intrest is principal&rate&time:${si}`);
}

