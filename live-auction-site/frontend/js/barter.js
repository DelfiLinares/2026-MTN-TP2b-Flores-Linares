const barterSystem = {
    init: function() {
        this.bindEvents();
    },

    bindEvents: function() {
        document.getElementById('uploadImage').addEventListener('change', this.handleImageUpload.bind(this));
        document.getElementById('calculateValue').addEventListener('click', this.calculateValue.bind(this));
    },

    handleImageUpload: function(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                this.uploadImage(e.target.result);
            };
            reader.readAsDataURL(file);
        }
    },

    uploadImage: function(imageData) {
        fetch('/api/barter/upload', {
            method: 'POST',
            body: JSON.stringify({ image: imageData }),
            headers: {
                'Content-Type': 'application/json'
            }
        })
        .then(response => response.json())
        .then(data => {
            console.log('Image uploaded:', data);
            // Handle response
        })
        .catch(error => {
            console.error('Error uploading image:', error);
        });
    },

    calculateValue: function() {
        const imageData = document.getElementById('uploadedImageData').value; // Assuming this is where the image data is stored
        fetch('/api/barter/calculate', {
            method: 'POST',
            body: JSON.stringify({ image: imageData }),
            headers: {
                'Content-Type': 'application/json'
            }
        })
        .then(response => response.json())
        .then(data => {
            console.log('Calculated value:', data.value);
            // Display the calculated value to the user
        })
        .catch(error => {
            console.error('Error calculating value:', error);
        });
    }
};

document.addEventListener('DOMContentLoaded', function() {
    barterSystem.init();
});