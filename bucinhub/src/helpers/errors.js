import Swal from 'sweetalert2'

export default function showError(error) {
  if (error.response) {
    let errorMessage = error.response.data.message;
    let htmlContent = '';

    if (Array.isArray(errorMessage)) {
      // Menggunakan class Tailwind untuk styling list
      htmlContent = `
        <div class="mt-2 flex flex-col items-start">
          <ul class="text-sm text-red-600 list-disc list-inside space-y-1 text-left w-full bg-red-50 p-4 rounded-lg border border-red-100">
            ${errorMessage.map(msg => `<li>${msg}</li>`).join('')}
          </ul>
        </div>
      `;
    } else {
      htmlContent = `<span class="text-gray-700">${errorMessage}</span>`;
    }

    Swal.fire({
      title: '<span class="text-2xl font-bold text-gray-800">Oops!</span>',
      html: htmlContent,
      icon: 'error',
      iconColor: '#ef4444', // Warna red-500 Tailwind
      confirmButtonText: 'Understood',
      confirmButtonColor: '#3b82f6', // Warna blue-500 Tailwind
      customClass: {
        popup: 'rounded-2xl shadow-xl', // Membuat border radius lebih halus
      }
    });
  } else {
    Swal.fire({
      title: 'Error!',
      text: "Something went wrong",
      icon: 'error'
    });
  }
}