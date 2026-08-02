define([
  'knockout',
  'ojs/ojdatetimepicker',
  'ojs/ojbutton',
  'ojs/ojoption',
  'ojs/ojformlayout'],

  function (ko) {
    function DashboardViewModel() {
      var self = this;

      self.selectedLang = ko.observable();

      self.setLang = function (event) {
        let newLocale = event.detail.value;

        window.localStorage.setItem('mylocale', newLocale);

        // Set RTL for Arabic
        if (newLocale === 'ar-EG') {
          window.localStorage.setItem('dir', 'rtl');
        } else {
          window.localStorage.setItem('dir', 'ltr');
        }

        location.reload();
      };
    }

    return new DashboardViewModel();
  });
