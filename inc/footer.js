document.querySelector("body.pub > main")?.insertAdjacentHTML("beforeend", `
  <div class="ps">
    애정을 담은<br />
    작업물만 모았습니다.
  </div>
`);

document.currentScript.insertAdjacentHTML("beforebegin", `
  <footer id="footer">
    <div class="copyright">© Copyright iamEunsil 2021.</div>
  </footer>
`);
