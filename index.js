let txt= document.getElementById('txt');
function Clear()
{
    txt.value="0";
}

function del()
{
    txt.value=txt.value.slice(0,-1)
}

function display(t)
{
    txt.value = txt.value+t
}
function result()
{
    txt.value = eval(txt.value)
}
function pow(n)
{
    let num=Number(txt.value);
    txt.value= Math.pow(num,n);

}
function sqrt()
{
    let num=Number(txt.value);
    txt.value= Math.sqrt(num);

}
function cbrt()
{
    let num=Number(txt.value);
    txt.value= Math.cbrt(num);

}
function log()
{
    num=Number(txt.value)
    txt.value=Math.log(num)
}
function sin()
{
    num=Number(txt.value)
    txt.value=Math.sin(num)

}
function cos()
{
    num=Number(txt.value)
    txt.value=Math.cos(num)
}
