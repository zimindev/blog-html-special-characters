const comment = '<img src=x onerror=alert(1)>';

// dangerous: the string becomes HTML
box.innerHTML = comment;

// safe: the string stays text
box.textContent = comment;
