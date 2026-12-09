$(document).ready(function () {


  // configure table columns
  function createTableColumns() {
    var tableColumns = [
      { 'data': 'displayName', 'title': 'Database Vendor / Publisher', 'className': 'displayName', "defaultContent": "" },
      { 'data': 'productName', 'title': 'AI Tool Name (with Access Link)', 'className': 'productName', "defaultContent": "" },
      { 'data': 'aiTypes', 'title': 'AI Functionality', 'className': 'aiTypes', "defaultContent": "" },
      { 'data': 'aiPolicyAndDocumentationLinks', 'title': 'AI Policy & Documentation Links', 'className': 'aiPolicyAndDocumentation', "defaultContent": "" },
      { 'data': 'thirdPartyAIUsage', 'title': 'Third Party AI Usage Disclosure', 'className': 'thirdPartyAIUsage', "defaultContent": "" },
      { 'data': 'thirdPartyAIProviders', 'title': 'Third Party AI Provider(s)', 'className': 'thirdPartyAIProviders', "defaultContent": "" },
      { 'data': 'useResourceWithoutAI', 'title': 'Can I use this resource without using AI? (Beta)', 'className': 'reuseResourceWithoutAI', "defaultContent": "" },
      { 'data': 'modelTrainOnData', 'title': 'Does the model train on my data?', 'className': 'modelTrainOnData', "defaultContent": "" },
      { 'data': 'dataRetained', 'title': 'Is my data retained?', 'className': 'dataRetained', "defaultContent": "" },
    ];
    return tableColumns;
  }

  function filterButtons() {
    $(".form-check-input")
      .click(function (event) {
        var value = $(this).attr('value');
        var columnIndex;

        // Determine which column to search based on the radio button value
        switch (value) {
          case 'Vendor':
            columnIndex = 0;
            break;
          case 'AI Tool':
            columnIndex = 1;
            break;
          case 'AI Types':
            columnIndex = 2;
            break;
          default:
            columnIndex = null;
        }

        // Clear all column searches first
        oTable.columns().search('').draw();

        if (columnIndex !== null) {
          oTable
            .column(columnIndex)
            .search(value)
            .draw();
        }
      });
    }

  // Filter state tracking
  var activeFilters = {
    aiTypes: '',
    governance: ''
  };

  function applyFilters() {
    oTable.draw();
    updateToolsCount();
  }

  function updateToolsCount() {
    var count = oTable.rows({ search: 'applied' }).count();
    if (count === 0) {
      $('#toolsShown').text('No tools found');
    } else {
      $('#toolsShown').text(count + ' tool' + (count !== 1 ? 's' : '') + ' shown');
    }
    
    var hasActiveFilters = activeFilters.aiTypes !== '' || activeFilters.governance !== '';
    $('#clearFilters').toggle(hasActiveFilters);
  }

  function matchesGovernanceFilter(data) {
    if (activeFilters.governance === '') return true;

    switch (activeFilters.governance) {
      case 'aiOptional':
        return data.useResourceWithoutAI && data.useResourceWithoutAI.includes('Yes');
      case 'noTraining':
        return data.modelTrainOnData && data.modelTrainOnData.includes('Not Used');
      case 'notRetained':
        return data.dataRetained && data.dataRetained.includes('Not Retained');
      case 'needsReview':
        return data.thirdPartyAIUsage && (data.thirdPartyAIUsage.includes('Unclear') || data.thirdPartyAIUsage.includes('No Data Found'));
      default:
        return true;
    }
  }

  function setupFilterButtons() {
    $('.filter-btn').click(function(e) {
      e.preventDefault();
      var filterType = $(this).data('filter-type');
      var filterValue = $(this).data('filter-value');
      
      // Clear buttons in the same group
      $('.filter-btn[data-filter-type="' + filterType + '"]').removeClass('active');
      
      // Set active filter
      activeFilters[filterType] = filterValue;
      $(this).addClass('active');
      
      applyFilters();
    });

    // Clear filters button
    $('#clearFilters').click(function(e) {
      e.preventDefault();
      activeFilters.aiTypes = '';
      activeFilters.governance = '';
      $('.filter-btn').removeClass('active');
      applyFilters();
    });
  }

  // Custom DataTable filter function
  $.fn.dataTable.ext.search.push(function(settings, data, dataIndex) {
    var rowData = settings.aoData[dataIndex]._aData;
    
    // Check AI Types filter
    if (activeFilters.aiTypes !== '') {
      if (!rowData.aiTypes || !rowData.aiTypes.includes(activeFilters.aiTypes)) {
        return false;
      }
    }
    
    // Check governance filters
    if (!matchesGovernanceFilter(rowData)) {
      return false;
    }
    
    return true;
  });

  // create the table container and object
  $('#googleSheetsDataTable').html('<table cellpadding="0" cellspacing="0" border="0" class="display table" id="data-table-container" style="width:100%"></table>');
  var url = 'https://docs.google.com/spreadsheets/d/1uJA6Y0Uh_5bny2IoKXR4PuIuWsD6PF5S/gviz/tq?tqx=out:csv&sheet=Vendors';
  if (window.location.href.indexOf("accountability-dashboard") > -1) {
    url = 'https://sheets.googleapis.com/v4/spreadsheets/1A_o9Nk-COZl21FqTKgcwhS_EU1wo3reEMvufj3fovWc/values/A:G?key=AIzaSyCmqnBijhOsTPfft3WE6rYAfQ1tERXPoAg';
  }
  //this function creates the datatable and selects configuration options
  var oTable = $('#data-table-container').DataTable({
    responsive: true,
    scrollY: '700px',
    buttons: [],
    pageLength: 100,
    //get the data via AJAX from Google Sheets
    ajax: function (data, callback) {
      fetch(url)
        .then(r => r.text())
        .then(csvText => {
          const parsed = Papa.parse(csvText, { header: true, skipEmptyLines: true });

          // Map CSV headers -> your field names used in createTableColumns()
          const rows = (parsed.data || []).map(row => ({
            displayName: TableDemoUtils.escapeHtml(row['Database Vendor / Publisher'] || ''),
            productName: TableDemoUtils.formatLinkedPairs(row['AI Tool Name (with Access Link)']),
            aiTypes: TableDemoUtils.formatBadges(row['AI Functionality'], {
              'Search Interpretation': 'bg-primary',
              'Recommender': 'bg-success',
              'Generative': 'bg-secondary',
              'Hybrid': 'bg-warning text-dark',
              'Summarization': 'bg-info text-dark',
              'Classification': 'bg-danger',
              'Predictive': 'bg-light text-dark',
              'Accessibility': 'bg-light text-dark'
            }),
            aiPolicyAndDocumentationLinks: TableDemoUtils.formatLinkedPairs(row['AI Policy & Documentation Links']),
            thirdPartyAIUsage: TableDemoUtils.formatBadge(row['Third Party AI Usage Disclosure'], {
              'Yes': 'bg-success',
              'Unclear': 'bg-danger',
              'Not Used': 'bg-primary',
              'No Data Found': 'bg-info text-dark',
              'Not Applicable': 'bg-warning text-dark'
            }),
            thirdPartyAIProviders: TableDemoUtils.escapeHtml(row['Third Party AI Provider(s)'] || ''),
            useResourceWithoutAI: TableDemoUtils.formatBadge(row['Can I use this resource without using AI? (Beta)'], {
              'Yes': 'bg-success',
              'No Data Found': 'bg-primary',
              'No': 'bg-danger',
              'Partial': 'bg-info text-dark',
              'Unclear': 'bg-warning text-dark'
            }),
            modelTrainOnData: TableDemoUtils.formatBadge(row['Does the model train on my data?'], {
              'Yes': 'bg-primary',
              'No Data Found': 'bg-success',
              'No': 'bg-danger',
              'Partial': 'bg-info text-dark',
              'Unclear': 'bg-warning text-dark'
            }),
            dataRetained: TableDemoUtils.formatBadge(row['Is my data retained?'], {
              'Yes': 'bg-primary',
              'No Data Found': 'bg-success',
              'No': 'bg-danger',
              'Partial': 'bg-info text-dark',
              'Unclear': 'bg-warning text-dark'
            }),
          }));

          callback({ data: rows });
        })
        .catch(err => {
          console.error('CSV fetch/parse error:', err);
          callback({ data: [] });
        });
    },
    //initial order by column 6, the default sort
    'order': [[0, "asc"]],
    dom: 'Bfrtip',
    //use the column definition above to configure the columns
    'columns': createTableColumns(),
    'initComplete': function (settings) {
      filterButtons();
      setupFilterButtons();
      updateToolsCount();
      oTable.columns.adjust().responsive.recalc();
    },
    //this functionruns after each row is created - used here to add CSS classes for styling based on cell content
    'createdRow': function (row, data, dataIndex) {
      $(row).children('.priority').addClass(data.priority);
      $(row).children('.status').addClass(data.status);
      // $(row).children('.COMPLETED').append('<img class="table-icon" src="icons/correct.png">');
      //$(row).children('.NOT').append('<img class="table-icon" src="icons/pending.png">');
      // $(row).children('.IN-PROGRESS').append('<img class="table-icon" src="icons/settings.png">'); 
    }


  });

  $(window).on('load', function () {
    oTable.columns.adjust().responsive.recalc();
  });

  $(window).on('resize', function () {
    oTable.columns.adjust().responsive.recalc();
  });

});
