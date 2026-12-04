function show(){var h=(location.hash||"#resume").slice(1);if(h!=="biodata")h="resume";
["resume","biodata"].forEach(function(id){document.getElementById(id).classList.toggle("on",id===h);document.getElementById("t-"+id).classList.toggle("on",id===h)})}
addEventListener("hashchange",show);show();
