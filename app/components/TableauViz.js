'use client';

import { useEffect, useRef } from 'react';

export default function TableauViz({ vizData }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!vizData || !containerRef.current) return;

    // Clear previous content
    containerRef.current.innerHTML = '';

    // Create the tableau placeholder div
    const placeholderDiv = document.createElement('div');
    placeholderDiv.className = 'tableauPlaceholder';
    placeholderDiv.id = vizData.id;
    placeholderDiv.style.position = 'relative';

    // Determine if this is a new format (BookX_/SheetX) or old format (shared/)
    const isNewFormat = vizData.path.includes('Book') && vizData.path.includes('Sheet');

    // Create noscript fallback
    const noscript = document.createElement('noscript');
    const fallbackLink = document.createElement('a');
    fallbackLink.href = '#';
    const fallbackImg = document.createElement('img');
    fallbackImg.alt = vizData.title;
    fallbackImg.src = isNewFormat 
      ? `https://public.tableau.com/static/images/Bo/${vizData.path}/1_rss.png`
      : `https://public.tableau.com/static/images/${vizData.path.split('/')[1]}/${vizData.path.split('/')[1]}/1_rss.png`;
    fallbackImg.style.border = 'none';
    fallbackLink.appendChild(fallbackImg);
    noscript.appendChild(fallbackLink);

    // Create the object element
    const objectElement = document.createElement('object');
    objectElement.className = 'tableauViz';
    objectElement.style.display = 'none';
    
    // Add parameters based on format
    const params = isNewFormat ? [
      { name: 'host_url', value: 'https%3A%2F%2Fpublic.tableau.com%2F' },
      { name: 'embed_code_version', value: '3' },
      { name: 'site_root', value: '' },
      { name: 'name', value: vizData.path },
      { name: 'tabs', value: 'no' },
      { name: 'toolbar', value: 'yes' },
      { name: 'static_image', value: `https://public.tableau.com/static/images/Bo/${vizData.path}/1.png` },
      { name: 'animate_transition', value: 'yes' },
      { name: 'display_static_image', value: 'yes' },
      { name: 'display_spinner', value: 'yes' },
      { name: 'display_overlay', value: 'yes' },
      { name: 'display_count', value: 'yes' },
      { name: 'language', value: 'fr-CA' },
      { name: 'filter', value: 'publish=yes' }
    ] : [
      { name: 'host_url', value: 'https%3A%2F%2Fpublic.tableau.com%2F' },
      { name: 'embed_code_version', value: '3' },
      { name: 'path', value: vizData.path },
      { name: 'toolbar', value: 'yes' },
      { name: 'static_image', value: `https://public.tableau.com/static/images/${vizData.path.split('/')[1]}/${vizData.path.split('/')[1]}/1.png` },
      { name: 'animate_transition', value: 'yes' },
      { name: 'display_static_image', value: 'yes' },
      { name: 'display_spinner', value: 'yes' },
      { name: 'display_overlay', value: 'yes' },
      { name: 'display_count', value: 'yes' },
      { name: 'language', value: 'fr-CA' },
      { name: 'filter', value: 'publish=yes' }
    ];

    params.forEach(param => {
      const paramElement = document.createElement('param');
      paramElement.name = param.name;
      paramElement.value = param.value;
      objectElement.appendChild(paramElement);
    });

    // Assemble the elements
    placeholderDiv.appendChild(noscript);
    placeholderDiv.appendChild(objectElement);
    containerRef.current.appendChild(placeholderDiv);

    // Add the script to initialize the viz
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.innerHTML = `
      var divElement = document.getElementById('${vizData.id}');
      var vizElement = divElement.getElementsByTagName('object')[0];
      vizElement.style.width='100%';
      vizElement.style.height=(divElement.offsetWidth*0.75)+'px';
      var scriptElement = document.createElement('script');
      scriptElement.src = 'https://public.tableau.com/javascripts/api/viz_v1.js';
      vizElement.parentNode.insertBefore(scriptElement, vizElement);
    `;

    containerRef.current.appendChild(script);

    // Cleanup function
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [vizData]);

  return (
    <div 
      ref={containerRef} 
      className="w-full bg-white rounded-lg shadow-lg"
      style={{ minHeight: '600px' }}
    />
  );
}
