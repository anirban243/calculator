const screen = document.getElementById('display');
const exprScreen = document.getElementById('expression');
let current = '0', previous = '', activeOp = null, shouldReset = false;
let fullExpression = '';

const displayOps = {'+': '+', '-': '−', '*': '×', '/': '÷', '%': '%', 'pow': '^'};

function switchMode(mode) {
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.menu-bar button').forEach(b => b.classList.remove('active'));
    
    document.getElementById(`panel-${mode}`).classList.add('active');
    document.getElementById(`btn-${mode === 'standard' ? 'std' : mode === 'scientific' ? 'sci' : 'conv'}`).classList.add('active');
    
    if(mode === 'converter') {
        document.getElementById('screen-box').style.display = 'none';
        runConversion();
    } else {
        document.getElementById('screen-box').style.display = 'flex';
        clearCalc();
    }
}

function pressNum(num) {
    if (current === '0' || shouldReset) { current = num; shouldReset = false; }
    else { current += num; }
    screen.value = current;
    updateExpressionPreview();
}

function pressDec(dot) {
    if (shouldReset) { current = '0.'; shouldReset = false; screen.value = current; updateExpressionPreview(); return; }
    if (!current.includes(dot)) { current += dot; screen.value = current; updateExpressionPreview(); }
}

function clearCalc() { current = '0'; previous = ''; activeOp = null; fullExpression = ''; screen.value = current; exprScreen.innerText = ''; }
function changeSign() { current = (parseFloat(current) * -1).toString(); screen.value = current; updateExpressionPreview(); }

function setOp(op) {
    if (activeOp !== null && !shouldReset) runCalc();
    previous = current; activeOp = op; shouldReset = true;
    fullExpression = previous + ' ' + (displayOps[op] || op) + ' ';
    exprScreen.innerText = fullExpression;
}

function updateExpressionPreview() {
    if (activeOp !== null) exprScreen.innerText = fullExpression + current;
}

function runCalc() {
    if (activeOp === null || shouldReset) return;
    let res, p = parseFloat(previous), c = parseFloat(current);
    if (isNaN(p) || isNaN(c)) return;

    switch (activeOp) {
        case '+': res = p + c; break;
        case '-': res = p - c; break;
        case '*': res = p * c; break;
        case '/': res = c === 0 ? 'Error' : p / c; break;
        case '%': res = p % c; break;
        case 'pow': res = Math.pow(p, c); break;
    }
    
    exprScreen.innerText = previous + ' ' + (displayOps[activeOp] || activeOp) + ' ' + current + ' =';
    current = res.toString(); activeOp = null; shouldReset = true; screen.value = current; 
}

function sciOp(type) {
    let val = parseFloat(current);
    switch(type) {
        case 'sqrt': exprScreen.innerText = '√(' + current + ')'; current = Math.sqrt(val).toString(); break;
        case 'sqr': exprScreen.innerText = '(' + current + ')²'; current = (val * val).toString(); break;
        case 'pi': current = Math.PI.toString(); break;
        case 'pow': setOp('pow'); return;
    }
    shouldReset = true; screen.value = current;
}

function updateUnits() { runConversion(); }
function runConversion() {
    const type = document.getElementById('conv-type').value;
    const val = parseFloat(document.getElementById('conv-input').value) || 0;
    let out = type === 'length' ? (val / 1000 + " km") : ((val * 2.20462).toFixed(2) + " lbs");
    document.getElementById('conv-result').value = out;
}
