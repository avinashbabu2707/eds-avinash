export default function decorate(block) {
  [...block.children].forEach((row) => {
    const [title, content] = row.children;

    // Create the details/summary structure
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    
    summary.append(...title.childNodes);
    details.append(summary);
    details.append(content);

    // Replace the old row with our new structure
    row.replaceWith(details);
  });
}
