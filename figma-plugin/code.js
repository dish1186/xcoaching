figma.showUI(__html__, { visible: false });

figma.ui.onmessage = async (msg) => {
  if (msg.type !== 'image') return;
  try {
    const bytes = new Uint8Array(msg.data);
    const image = figma.createImage(bytes);

    const page = figma.createPage();
    page.name = 'XCoaching — Full Page';

    const frame = figma.createFrame();
    frame.name = 'Full Page Capture';
    frame.resize(640, 2480);
    frame.fills = [{
      type: 'IMAGE',
      scaleMode: 'FILL',
      imageHash: image.hash
    }];
    frame.cornerRadius = 0;
    frame.clipsContent = true;

    page.appendChild(frame);
    figma.currentPage = page;
    figma.viewport.scrollAndZoomIntoView([frame]);

    await figma.closePlugin('✓ XCoaching UI captured into "XCoaching — Full Page"');
  } catch (err) {
    figma.closePlugin('Error: ' + err.message);
  }
};
