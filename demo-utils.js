(function (global) {
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function safeUrl(value) {
    var trimmed = String(value || '').trim();
    return /^https?:\/\//i.test(trimmed) ? trimmed : '';
  }

  function formatLinkedPairs(raw) {
    if (!raw) return '';

    var lines = String(raw)
      .split(/\r?\n/)
      .map(function (line) { return line.trim(); })
      .filter(function (line) { return line.length > 0; });
    var items = [];

    for (var i = 0; i < lines.length; i += 2) {
      var name = lines[i];
      var url = safeUrl(lines[i + 1] || '');

      if (!url && /^https?:\/\//i.test(name)) {
        url = safeUrl(name);
        name = lines[i + 1] || name;
      }
      if (!url && !/^https?:\/\//i.test(name) && lines[i + 1]) {
        var possibleUrl = safeUrl(lines[i + 1]);
        if (possibleUrl) url = possibleUrl;
      }

      if (url) {
        items.push(
          "<a target='_blank' rel='noopener noreferrer' href='" +
          escapeHtml(url) + "'>" + escapeHtml(name) + '</a>'
        );
      } else {
        items.push(escapeHtml(name));
      }
    }

    return items.join('<br><br>');
  }

  function formatBadge(value, classNames) {
    var text = String(value || '').trim();
    if (!text) return '';

    var className = classNames[text] || 'bg-secondary';
    return "<span style='margin-bottom: 2px' class='badge rounded-pill " +
      className + "'>" + escapeHtml(text) + '</span>';
  }

  function formatBadges(raw, classNames) {
    if (!raw) return '';

    return String(raw)
      .split(',')
      .map(function (value) { return formatBadge(value, classNames); })
      .filter(function (badge) { return badge !== ''; })
      .join('<br>');
  }

  global.TableDemoUtils = {
    escapeHtml: escapeHtml,
    formatLinkedPairs: formatLinkedPairs,
    formatBadge: formatBadge,
    formatBadges: formatBadges
  };
})(window);
