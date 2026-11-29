if(typeof Chart!=="undefined"){
Chart.defaults.font.family="Manrope, Arial, sans-serif";Chart.defaults.font.size=10;Chart.defaults.color="#758077";
const years=(start,vals)=>vals.map((_,i)=>String(start+i));
const common={responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{backgroundColor:"#243c31",padding:10}},scales:{x:{grid:{display:false},ticks:{maxRotation:0,autoSkip:true,maxTicksLimit:8}},y:{grid:{color:"#e7e9e2"},border:{display:false}}}};
function line(id,labels,data,suffix="",beginAtZero=false){const el=document.getElementById(id);if(!el)return;new Chart(el,{type:"line",data:{labels,datasets:[{data,borderColor:"#547965",backgroundColor:"rgba(84,121,101,.12)",fill:true,tension:.28,pointRadius:3,pointBackgroundColor:"#b68c51",borderWidth:2}]},options:{...common,scales:{...common.scales,y:{...common.scales.y,beginAtZero,ticks:{callback:v=>v+suffix}}}}});}
line("debtChart",years(2016,[125.12,124.98,129.21,129.14,149.34,140.88,133.88,130.02,130.48,133.17]),[125.12,124.98,129.21,129.14,149.34,140.88,133.88,130.02,130.48,133.17],"%");
line("ageChart",years(2016,[22.3096,22.5587,22.8062,23.1042,23.3792,23.662,23.9292,24.2188,24.6248,25.0981]),[22.3096,22.5587,22.8062,23.1042,23.3792,23.662,23.9292,24.2188,24.6248,25.0981],"%");
line("opennessChart",years(2016,[54.4321,57.583,59.275,58.6942,53.9395,60.302,72.0165,65.1028,62.5926,62.5232]),[54.4321,57.583,59.275,58.6942,53.9395,60.302,72.0165,65.1028,62.5926,62.5232],"%");
line("inflationChart",years(2016,[-.0941,1.2265,1.1375,.6112,-.1377,1.8738,8.2013,5.6222,.9824,1.5317]),[-.0941,1.2265,1.1375,.6112,-.1377,1.8738,8.2013,5.6222,.9824,1.5317],"%");
line("capitalChart",years(2016,[17.2935,17.5795,17.9722,18.1292,18.2018,20.7705,21.7757,22.6537,21.5129,21.8347]),[17.2935,17.5795,17.9722,18.1292,18.2018,20.7705,21.7757,22.6537,21.5129,21.8347],"%");
line("reservesChart",years(2016,[2.9516,2.9604,2.7026,3.2681,4.6475,3.8721,3.1271,3.3767,4.0176,5.6705]),[2.9516,2.9604,2.7026,3.2681,4.6475,3.8721,3.1271,3.3767,4.0176,5.6705],"");
line("yieldChart",years(2015,[54.022,55.99,51.748,53.508,53.362,56.265,55.628,47.5,50.594,49.818]),[54.022,55.99,51.748,53.508,53.362,56.265,55.628,47.5,50.594,49.818],"");
line("shadowChart",years(2015,[12.6,11.2,11.2,10.7,10.2,9.7,9,9.1,9.2,9]),[12.6,11.2,11.2,10.7,10.2,9.7,9,9.1,9.2,9],"%");
}