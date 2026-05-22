function generateCV() {
  const name = 
  document.getElementById('name').value;
  const email = 
  document.getElementById('email').value;
  const phone = 
  document.getElementById('phone').value;
  const education =
  document.getElementById('education').value;
  const experience = 
  document.getElementById('experience').value;
  const skills = 
  document.getElementById('skills').value;

  const preview = 
  document.getElementById('cvPreview');

  preview.innerHTML = `
    <h3>${name}</h3>
    <hr>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <hr>

    <p><strong>Education:</strong><br>${education.replace(/\n/g, "<br>")}</p>
    <hr>

    <p><strong>Experience:</strong><br>${experience.replace(/\n/g, "<br>")}</p>
    <hr>

    <p><strong>Skills:</strong> ${skills}</p>
  `;
}

function downloadCV() {
  const element = document.getElementById('cvPreview');

  if (!element.innerHTML.trim()) {
    alert("Please generate your CV first!");
    return;
  }

  const clone = element.cloneNode(true);

  const wrapper = document.createElement('div');
  wrapper.style.width = '210mm';
  wrapper.style.padding = '20px';
  wrapper.style.background = '#fff';
  wrapper.style.color = '#000';
  wrapper.style.fontFamily = 'Arial, sans-serif';

  wrapper.appendChild(clone);
  document.body.appendChild(wrapper);

  const opt = {
    margin: 0,
    filename: 'My_CV.pdf',
    image: { type: 'jpeg', quality: 1 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      scrollY: 0
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait'
    }
  };

  html2pdf()
    .set(opt)
    .from(wrapper)
    .save()
    .then(() => {
      document.body.removeChild(wrapper);
    });
}