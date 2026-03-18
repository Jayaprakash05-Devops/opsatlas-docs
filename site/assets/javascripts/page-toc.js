document.addEventListener('DOMContentLoaded', () => {
  const existingRepoLink = document.querySelector('a.fa-code-fork[href]');
  const repoUrl = existingRepoLink instanceof HTMLAnchorElement ? existingRepoLink.href : '';

  if (repoUrl) {
    let repoLabel = repoUrl;

    try {
      const parsed = new URL(repoUrl);
      const pathParts = parsed.pathname.replace(/^\//, '').split('/').filter(Boolean);
      repoLabel = pathParts[pathParts.length - 1] || parsed.hostname;
    } catch {
      const sanitizedUrl = repoUrl.replace(/^https?:\/\//, '');
      const pathParts = sanitizedUrl.split('/').filter(Boolean);
      repoLabel = pathParts[pathParts.length - 1] || sanitizedUrl;
    }

    repoLabel = repoLabel.replace(/\.git$/, '');

    const repoLink = document.createElement('a');
    repoLink.className = 'opsatlas-repo-link';
    repoLink.href = repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noreferrer';

    const repoIdentity = document.createElement('span');
    repoIdentity.className = 'opsatlas-repo-link__identity';

    const repoIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    repoIcon.setAttribute('class', 'opsatlas-repo-link__icon');
    repoIcon.setAttribute('viewBox', '0 0 16 16');
    repoIcon.setAttribute('aria-hidden', 'true');

    const repoIconPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    repoIconPath.setAttribute('fill', 'currentColor');
    repoIconPath.setAttribute('d', 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 4.74c.68 0 1.37.09 2.01.26 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z');
    repoIcon.appendChild(repoIconPath);

    const repoLabelNode = document.createElement('p');
    repoLabelNode.className = 'opsatlas-repo-link__label';
    repoLabelNode.textContent = 'GitHub';

    const repoValueNode = document.createElement('p');
    repoValueNode.className = 'opsatlas-repo-link__value';
    repoValueNode.textContent = repoLabel;

    repoIdentity.appendChild(repoIcon);
    repoIdentity.appendChild(repoLabelNode);

    repoLink.appendChild(repoIdentity);
    repoLink.appendChild(repoValueNode);
    document.body.appendChild(repoLink);
  }

  const articleBody = document.querySelector('.rst-content .section');
  if (articleBody) {
    const headings = Array.from(articleBody.querySelectorAll('h2[id], h3[id]'));

    if (headings.length > 0) {
      const toc = document.createElement('aside');
      toc.className = 'opsatlas-page-toc';

      const title = document.createElement('p');
      title.className = 'opsatlas-page-toc__title';
      title.textContent = 'On this page';
      toc.appendChild(title);

      const list = document.createElement('ul');
      list.className = 'opsatlas-page-toc__list';

      for (const heading of headings) {
        const item = document.createElement('li');
        item.className = `opsatlas-page-toc__item opsatlas-page-toc__item--depth-${heading.tagName === 'H3' ? '3' : '2'}`;

        const link = document.createElement('a');
        link.className = 'opsatlas-page-toc__link';
        link.href = `#${heading.id}`;
        link.textContent = heading.textContent.replace(/¶$/, '').trim();

        item.appendChild(link);
        list.appendChild(item);
      }

      toc.appendChild(list);
      document.body.appendChild(toc);
    }
  }

  const clock = document.createElement('aside');
  clock.className = 'opsatlas-clock';

  const label = document.createElement('p');
  label.className = 'opsatlas-clock__label';
  label.textContent = 'Local time';

  const dateNode = document.createElement('p');
  dateNode.className = 'opsatlas-clock__date';

  const timeNode = document.createElement('p');
  timeNode.className = 'opsatlas-clock__time';

  clock.appendChild(label);
  clock.appendChild(dateNode);
  clock.appendChild(timeNode);
  document.body.appendChild(clock);

  const updateClock = () => {
    const now = new Date();
    dateNode.textContent = new Intl.DateTimeFormat(undefined, {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(now);
    timeNode.textContent = new Intl.DateTimeFormat(undefined, {
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit'
    }).format(now);
  };

  updateClock();
  window.setInterval(updateClock, 1000);
});