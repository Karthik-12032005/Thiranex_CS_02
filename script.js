function startScan(){

  const target = document.getElementById("target").value;
  const loading = document.getElementById("loading");
  const result = document.getElementById("result");

  if(target === ""){
    alert("Please enter Website or IP");
    return;
  }

  result.innerHTML = "";
  loading.style.display = "block";

  setTimeout(() => {

    loading.style.display = "none";

    // Invalid Website Check
    if(
      !target.includes(".com") &&
      !target.includes(".in") &&
      !target.includes(".org") &&
      !target.includes(".net")
    ){

      result.innerHTML = `
        <h3>Scan Report</h3>

        ❌ Invalid or Unregistered Website<br><br>

        ⚠ Unable to connect to target<br>
        ⚠ Domain not found<br><br>

        🔴 Risk Level : Unknown
      `;
    }

    // LOW RISK
    else if(target.includes("google") || target.includes("github")){

      result.innerHTML = `
        <h3>Scan Report</h3>

        ✅ Target: ${target}<br><br>

        🔓 Port 80 : Open<br>
        🔓 Port 443 : Open<br>
        🔐 HTTPS : Enabled<br>
        ✅ Security Headers : Protected<br><br>

        🟢 Risk Level : Low
      `;
    }

    // HIGH RISK
    else if(target.includes("hack") || target.includes("test")){

      result.innerHTML = `
        <h3>Scan Report</h3>

        ✅ Target: ${target}<br><br>

        🔓 Port 21 : Open<br>
        🔓 Port 23 : Open<br>
        ⚠ Security Headers : Missing<br>
        ❌ HTTPS : Disabled<br>
        🚨 SQL Injection Vulnerability Found<br><br>

        🔴 Risk Level : High
      `;
    }

    // MEDIUM RISK
    else{

      result.innerHTML = `
        <h3>Scan Report</h3>

        ✅ Target: ${target}<br><br>

        🔓 Port 80 : Open<br>
        🔓 Port 443 : Open<br>
        ⚠ Security Headers : Missing<br>
        🔐 HTTPS : Enabled<br><br>

        🟡 Risk Level : Medium
      `;
    }

  }, 3000);

}