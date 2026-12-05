let winnings = [];
let allBuyIns = [];
let allBBs = [];
let allSBs = [];
let totalHours = [];

function logSession(){
	// grab the user value
	const buyIn = parseInt(document.getElementById("buyInField").value);
	const bb = parseInt(document.getElementById("bb").value);
	const sb = parseInt(document.getElementById("sb").value);
	const hoursInput = parseInt(document.getElementById("hoursInput").value);
	const cashOut = parseInt(document.getElementById("cashOut").value);
	
	// chuck them into an array
	winnings.push(cashOut);
	allBuyIns.push(buyIn);
	allBBs.push(bb);
	allSBs.push(sb);
	totalHours.push(hoursInput);
	
	updateStats();
	
	
	
}

function updateStats(){
	
	// sum the contents of the arrays
	let sumWinnings = 0;
	for (let i = 0; i < winnings.length; i++){
		
		sumWinnings = sumWinnings + winnings[i];
		
	}
	let sumHours = 0;
	for (let i = 0; i < totalHours.length; i++){
		
		sumHours = sumHours + totalHours[i];
		
	}
	let sumBuyIns = 0;
	for (let i = 0; i < allBuyIns.length; i++){
		
		sumBuyIns = sumBuyIns + allBuyIns[i];
		
	}
	let netMoney = sumWinnings - sumBuyIns;
	
	
	 // display the summed values;
	totalHoursValue.textContent = `${sumHours}`;
	totalBuyInsValue.textContent = `${sumBuyIns}`;
	totalWinningsValue.textContent = `${sumWinnings}`;
	totalProfitValue.textContent = `${netMoney}`;
	
	
}
