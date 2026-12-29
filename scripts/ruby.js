// scripts/ruby.js
(function () {
  function applyRubyStyles(ruby, rt, isOver) {
    // 親要素 <ruby> のスタイル
    ruby.style.setProperty('position', 'relative', 'important');
    //ルビつきの文字が行の折返しにきたら、折返しを禁止して次の行に送る。ルビつきのまま折り返したい場合はモノルビにする
    ruby.style.setProperty('display', 'inline-block', 'important');
    ruby.style.setProperty('white-space', 'nowrap', 'important');

    // 子要素 <rt> のインラインスタイルを直接 !important 付きで上書き
    rt.style.setProperty('position', 'absolute', 'important');
    rt.style.setProperty('right', '-0.4em', 'important'); //親文字とルビの距離
    rt.style.setProperty('font-size', '0.5em', 'important');
    rt.style.setProperty('line-height', '1', 'important');
    rt.style.setProperty('white-space', 'nowrap', 'important');
    rt.style.setProperty('display', 'flex', 'important');
    rt.style.setProperty('flex-direction', 'row', 'important');
    rt.style.setProperty('align-items', 'center', 'important');

    if (isOver) {
      // 親文字より長いルビ（上下均等にはみ出し）
      rt.style.setProperty('top', '-100%', 'important');
      rt.style.setProperty('bottom', '-100%', 'important');
      rt.style.setProperty('margin', 'auto 0', 'important');
      rt.style.setProperty('height', 'auto', 'important');
      rt.style.setProperty('justify-content', 'center', 'important');
    } else {
      // 親文字以下の長さのルビ（1-2-1 均等割付け）
      rt.style.setProperty('top', '0', 'important');
      rt.style.setProperty('bottom', '0', 'important');
      rt.style.setProperty('margin', '0', 'important');
      rt.style.setProperty('height', '100%', 'important');
      rt.style.setProperty('justify-content', 'space-around', 'important');
    }
  }

  function convertRuby() {
    const rubies = document.querySelectorAll('ruby:not(.r-121):not(.r-over)');
    rubies.forEach((ruby) => {
      const rt = ruby.querySelector('rt');
      if (!rt) return;

      const baseText = Array.from(ruby.childNodes)
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .map((node) => node.textContent)
        .join('');
      const rubyText = rt.textContent || '';

      const baseLen = Array.from(baseText).length;
      const rubyLen = Array.from(rubyText).length;
      const isOver = rubyLen * 0.5 > baseLen;

      if (!rt.querySelector('span')) {
        rt.innerHTML = Array.from(rubyText)
          .map((char) => `<span>${char}</span>`)
          .join('');
      }

      ruby.classList.add(isOver ? 'r-over' : 'r-121');
      applyRubyStyles(ruby, rt, isOver);
    });
  }

  // 即時実行
  convertRuby();

  // Vivliostyle の組版完了・DOM再構築後にスタイルが戻された場合に再適用
  setTimeout(convertRuby, 500);
  window.addEventListener('load', () => {
    convertRuby();
    setTimeout(convertRuby, 500);
  });
})();
