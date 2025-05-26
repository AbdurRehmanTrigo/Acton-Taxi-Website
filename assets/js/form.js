$(document).ready(function () {
    // Toggle child fields when the add-child button is clicked
    const $addChildBtn = $(".add-child-btn");
    const $childFields = $(".child-fields");
    $childFields.hide();
    console.log("Child toggle executed.");
    $addChildBtn.on("click", function () {
      if ($childFields.css("display") === "none") {
        $childFields.css("display", "flex");
      } else {
        $childFields.hide();
      }
    });
  });


  // <!-- Google Maps API -->
<script src="https://maps.googleapis.com/maps/api/js?key=AIzaSyCXXZ9VqXu2DV6UfyOLKERn074at4mY8BI&libraries=places"></script>





 function initializeAutocomplete() {
    // Get all form containers
    const formContainers = document.querySelectorAll(".form-container");

    // Loop through each form container
    formContainers.forEach((form) => {
      // Get the inputs and hidden fields for the current form
      const inputFrom = form.querySelector(".locationInputFrom");
      const startLat = form.querySelector(".start_Lat");
      const startLng = form.querySelector(".start_Lng");

      const inputTo = form.querySelector(".locationInputTo");
      const endLat = form.querySelector(".end_Lat");
      const endLng = form.querySelector(".end_Lng");

      // Attach autocomplete to the "From" input
      const autocompleteFrom = new google.maps.places.Autocomplete(inputFrom);
      autocompleteFrom.addListener("place_changed", function () {
        const place = autocompleteFrom.getPlace();
        if (place.geometry && place.geometry.location) {
          startLat.value = place.geometry.location.lat();
          startLng.value = place.geometry.location.lng();
        } else {
          console.error("Place details not found for 'From' location.");
        }
      });

      // Attach autocomplete to the "To" input
      const autocompleteTo = new google.maps.places.Autocomplete(inputTo);
      autocompleteTo.addListener("place_changed", function () {
        const place = autocompleteTo.getPlace();
        if (place.geometry && place.geometry.location) {
          endLat.value = place.geometry.location.lat();
          endLng.value = place.geometry.location.lng();
        } else {
          console.error("Place details not found for 'To' location.");
        }
      });
    });
  }

  // Initialize autocomplete when the page loads
  document.addEventListener("DOMContentLoaded", initializeAutocomplete);






  $(document).ready(function(){
    // Variables for the calendar widget
    var currentDateInput = null;  // holds the active date input element
    var currentTimeInput = null;  // holds the active time input element
    var currentDate = new Date();
    var currentMonth = currentDate.getMonth();
    var currentYear = currentDate.getFullYear();

    // Render the calendar for a given month and year
    function renderCalendar(month, year) {
      var calendarDiv = $('#calendar-picker');
      calendarDiv.empty();
      // Header with navigation buttons
      var header = $(
        '<div style="text-align:center; margin-bottom:5px;">' +
          '<button id="prev-month">&lt;</button> ' +
          '<span id="current-month-year"></span> ' +
          '<button id="next-month">&gt;</button>' +
        '</div>'
      );
      calendarDiv.append(header);
      var monthNames = ["January", "February", "March", "April", "May", "June",
                        "July", "August", "September", "October", "November", "December"];
      $('#current-month-year').text(monthNames[month] + ' ' + year);

      // Create calendar table
      var table = $('<table style="width:100%; border-collapse:collapse;"></table>');
      var thead = $('<thead><tr><th>Su</th><th>Mo</th><th>Tu</th><th>We</th><th>Th</th><th>Fr</th><th>Sa</th></tr></thead>');
      table.append(thead);
      var tbody = $('<tbody></tbody>');
      var firstDay = new Date(year, month, 1).getDay();
      var daysInMonth = new Date(year, month + 1, 0).getDate();
      var date = 1;
      for (var i = 0; i < 6; i++){
        var row = $('<tr></tr>');
        for (var j = 0; j < 7; j++){
          if(i === 0 && j < firstDay || date > daysInMonth) {
            row.append('<td>&nbsp;</td>');
          } else {
            var cell = $('<td style="padding:5px; border:1px solid #ddd; text-align:center; cursor:pointer;">' + date + '</td>');
            cell.on('click', function(){
              var selectedDate = $(this).text();
              var m = month + 1;
              var formattedDate = (m < 10 ? '0' + m : m) + '/' +
                                  (selectedDate < 10 ? '0' + selectedDate : selectedDate) + '/' +
                                  year;
              if (currentDateInput) {
                currentDateInput.val(formattedDate);
              }
              $('#calendar-picker').hide();
            });
            row.append(cell);
            date++;
          }
        }
        tbody.append(row);
      }
      table.append(tbody);
      calendarDiv.append(table);
    }

    // Initialize time picker dropdowns
    function initTimePicker() {
      if ($('#tp-hour option').length === 0) {
        for (var i = 1; i <= 12; i++){
          var hr = i < 10 ? '0' + i : i;
          $('#tp-hour').append('<option value="'+hr+'">'+hr+'</option>');
        }
      }
      if ($('#tp-minute option').length === 0) {
        for (var i = 0; i < 60; i++){
          var min = i < 10 ? '0' + i : i;
          $('#tp-minute').append('<option value="'+min+'">'+min+'</option>');
        }
      }
    }

    // Attach focus events for each form's date/time inputs
    $('.form-container form').each(function(){
      var $form = $(this);
      var $dateInput = $form.find('input[name="pick_date"]');
      var $timeInput = $form.find('input[name="pick_time"]');

      // When a date input receives focus, show the calendar widget near it
      $dateInput.on('focus', function(){
        currentDateInput = $(this);
        var offset = $(this).offset();
        $('#calendar-picker').css({
          top: offset.top + $(this).outerHeight(),
          left: offset.left
        }).show();
        renderCalendar(currentMonth, currentYear);
      });

      // When a time input receives focus, show the time picker widget near it
      $timeInput.on('focus', function(){
        currentTimeInput = $(this);
        var offset = $(this).offset();
        $('#time-picker').css({
          top: offset.top + $(this).outerHeight(),
          left: offset.left
        }).show();
        initTimePicker();
      });
    });

    // Calendar navigation buttons (delegated)
    $(document).on('click', '#prev-month', function(){
      currentMonth--;
      if(currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
      }
      renderCalendar(currentMonth, currentYear);
    });
    $(document).on('click', '#next-month', function(){
      currentMonth++;
      if(currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
      }
      renderCalendar(currentMonth, currentYear);
    });

    // When the OK button is clicked on the time picker, update the active time input
    $('#tp-ok').on('click', function(){
      var hr = $('#tp-hour').val();
      var min = $('#tp-minute').val();
      var ampm = $('#tp-ampm').val();
      if (currentTimeInput) {
        currentTimeInput.val(hr + ':' + min + ' ' + ampm);
      }
      $('#time-picker').hide();
    });

    // Hide the calendar and time picker if clicking outside of them or the associated inputs
    $(document).on('click', function(e){
      if(!$(e.target).closest('#calendar-picker, input[name="pick_date"]').length){
        $('#calendar-picker').hide();
      }
      if(!$(e.target).closest('#time-picker, input[name="pick_time"]').length){
        $('#time-picker').hide();
      }
    });
  });