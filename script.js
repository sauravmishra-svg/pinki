function noClicked() {
  document.getElementById("main-content").innerHTML = `
    <h2>You are not a kattar solo</h2>
    <p>You are just a banya shipper</p>

    <video width="100%" controls>
      <source src="NO.mp4" type="video/mp4">
      Your browser does not support video.
    </video>
  `;
}

function yesClicked() {
  document.getElementById("main-content").innerHTML = ` 
    <h2>You are kattar solo</h2>
    <p>Baseer bhai will himself deliver that pink chaddi to your house</p>

    <h3>Enjoy our loving video</h3>

    <video width="100%" controls>
      <source src="yes.mp4" type="video/mp4">
      Your browser does not support video.
    </video>
  `;
}
