(function() {
  const url = new URL(window.location.href);
  let shouldRedirect = false;

  // 1. Remove 'www.' from the hostname
  if (url.hostname.startsWith('www.')) {
    url.hostname = url.hostname.slice(4);
    shouldRedirect = true;
  }

  // 2. Remove the 'fbclid' tracking parameter
  if (url.searchParams.has('fbclid')) {
    url.searchParams.delete('fbclid');
    
    // If we aren't already redirecting, update the address bar without reloading
    if (!shouldRedirect) {
      window.history.replaceState(null, '', url.toString());
    }
  }

  // 3. Perform a single redirect if the hostname changed (preserving the cleaned query params)
  if (shouldRedirect) {
    window.location.replace(url.toString());
  }
})();
