/**
 * Website Profil Siswa - Ahmad Zakky Al Fitra
 * Berisi logika interaktivitas, modal kontak, download, dan Live Customizer Editor.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ---------------------------------------------------------------------------
  // 1. MODAL KONTAK
  // ---------------------------------------------------------------------------
  const contactBtn = document.getElementById('nav-contact-btn');
  const contactModal = document.getElementById('contact-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const contactForm = document.getElementById('contact-form');

  if (contactBtn && contactModal) {
    contactBtn.addEventListener('click', (e) => {
      e.preventDefault();
      contactModal.classList.add('active');
    });
  }

  if (modalCloseBtn && contactModal) {
    modalCloseBtn.addEventListener('click', () => {
      contactModal.classList.remove('active');
    });
  }

  // Tutup modal jika klik di luar box
  window.addEventListener('click', (e) => {
    if (e.target === contactModal) {
      contactModal.classList.remove('active');
    }
  });

  // Handle submit form kontak
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value;
      alert(`Terima kasih, ${name}! Pesan Anda berhasil dikirim.`);
      contactForm.reset();
      contactModal.classList.remove('active');
    });
  }

  // ---------------------------------------------------------------------------
  // 2. TOMBOL DOWNLOAD (Cetak / Unduh Halaman sebagai PDF)
  // ---------------------------------------------------------------------------
  const downloadBtn = document.getElementById('nav-download-btn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const choice = confirm('Apakah Anda ingin mencetak / menyimpan profil ini sebagai file PDF?');
      if (choice) {
        window.print();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 3. LIVE CUSTOMIZER / EDITOR LANGSUNG
  // ---------------------------------------------------------------------------
  let isEditing = false;
  const toggleBtn = document.getElementById('toggle-editor-btn');
  const customizerPanel = document.getElementById('customizer-panel');
  const editorBtnText = document.getElementById('editor-btn-text');
  const editorBtnIcon = document.getElementById('editor-btn-icon');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      isEditing = !isEditing;
      document.body.classList.toggle('is-editing', isEditing);

      const editableElements = document.querySelectorAll('[data-editable="true"]');
      editableElements.forEach((el) => {
        el.setAttribute('contenteditable', isEditing ? 'true' : 'false');
      });

      if (isEditing) {
        customizerPanel.style.display = 'flex';
        toggleBtn.classList.add('editing-active');
        editorBtnText.textContent = 'Selesai Mengedit';
        editorBtnIcon.textContent = '✅';
      } else {
        customizerPanel.style.display = 'none';
        toggleBtn.classList.remove('editing-active');
        editorBtnText.textContent = 'Aktifkan Edit Langsung';
        editorBtnIcon.textContent = '✏️';
      }
    });
  }

  // Ganti Warna Tema Secara Dinamis
  const colorBtns = document.querySelectorAll('.color-btn');
  colorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mainColor = btn.getAttribute('data-color');
      const headerColor = btn.getAttribute('data-header');

      document.documentElement.style.setProperty('--bg-main', mainColor);
      document.documentElement.style.setProperty('--bg-header', headerColor);
      document.documentElement.style.setProperty('--bg-footer', headerColor);
    });
  });

  // Ganti Foto Lokal via Input File
  function setupImageUpload(inputId, imgId) {
    const input = document.getElementById(inputId);
    const img = document.getElementById(imgId);
    if (input && img) {
      input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            img.src = event.target.result;
          };
          reader.readAsDataURL(file);
        }
      });
    }
  }

  setupImageUpload('upload-profile-input', 'profile-img');
  setupImageUpload('upload-hobby-1', 'hobby-img-1');
  setupImageUpload('upload-hobby-2', 'hobby-img-2');
  setupImageUpload('upload-hobby-3', 'hobby-img-3');

  // Tambah Baris Jadwal Baru
  const addScheduleBtn = document.getElementById('add-schedule-row-btn');
  const scheduleTableBody = document.querySelector('#schedule-table tbody');
  if (addScheduleBtn && scheduleTableBody) {
    addScheduleBtn.addEventListener('click', () => {
      const newRow = document.createElement('tr');
      newRow.innerHTML = `
        <td class="col-jam" data-editable="true" contenteditable="${isEditing ? 'true' : 'false'}">00.00 - 00.00</td>
        <td class="col-hari" data-editable="true" contenteditable="${isEditing ? 'true' : 'false'}">Aktivitas Baru (Klik untuk edit)</td>
      `;
      scheduleTableBody.appendChild(newRow);
      alert('Baris jadwal baru berhasil ditambahkan! Silakan klik teksnya untuk mengubah.');
    });
  }

  // Tambah Kartu Tugas Baru
  const addTaskBtn = document.getElementById('add-task-card-btn');
  const tasksList = document.getElementById('tasks-list');
  if (addTaskBtn && tasksList) {
    addTaskBtn.addEventListener('click', () => {
      const icons = ['●', '◆', '▲', '★', '■'];
      const randomIcon = icons[Math.floor(Math.random() * icons.length)];
      const newCard = document.createElement('div');
      newCard.className = 'task-card';
      newCard.innerHTML = `
        <div class="task-card-header">
          <span class="task-icon icon-circle">${randomIcon}</span>
          <h3 class="task-subject" data-editable="true" contenteditable="${isEditing ? 'true' : 'false'}">Mata Pelajaran Baru</h3>
        </div>
        <p class="task-description" data-editable="true" contenteditable="${isEditing ? 'true' : 'false'}">
          Tuliskan deskripsi tugas yang telah dikerjakan di sini...
        </p>
      `;
      tasksList.appendChild(newCard);
      alert('Kartu tugas baru berhasil ditambahkan!');
    });
  }

  // Ekspor / Unduh File HTML yang Telah Diedit
  const exportBtn = document.getElementById('export-html-btn');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      // Pastikan mode edit dimatikan terlebih dahulu agar hasil bersih
      const wasEditing = isEditing;
      if (wasEditing && toggleBtn) {
        toggleBtn.click();
      }

      const htmlContent = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'index.html';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      alert('File HTML yang telah dimodifikasi berhasil diunduh!');
    });
  }
});