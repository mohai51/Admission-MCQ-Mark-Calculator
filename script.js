
    const $ = (s)=>document.querySelector(s);
    const totalEl = $('#total');
    const wrongEl = $('#wrong');
    const out = $('#out');
    const msg = $('#msg');

    function format(n){ return Number.isInteger(n) ? n.toString() : n.toFixed(2); }

    $('#check').addEventListener('click', () => {
      msg.textContent = '';
      out.textContent = '';

      const total = Number(totalEl.value);
      const wrong = Number(wrongEl.value);

      if (!Number.isFinite(total) || !Number.isFinite(wrong)) {
        msg.textContent = 'Please enter valid numbers in both boxes.';
        return;
      }
      if (total < 0 || total > 200) {
        msg.textContent = 'Total Answer must be between 0 and 200.';
        return;
      }
      if (wrong < 0 || wrong > total) {
        msg.textContent = 'Wrong Answer cannot exceed Total Answer or be negative.';
        return;
      }

      const correct = total - wrong;
      
      const marks = (total - wrong)-(0.25 * wrong);
      const maxFromAttempted = total; 
      out.innerHTML =
        `You Answered: ${format(total)} | Correct: ${format(correct)} | Wrong: ${format(wrong)}<br>` +
        `Final Marks: <strong>${format(marks)}</strong> out of ${format(maxFromAttempted)}`;
    });