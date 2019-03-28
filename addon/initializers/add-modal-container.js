export function initialize(application) {
  let containerId = 'switchback-modals';

  if (typeof document === 'undefined') {
    return;
  }

  if (document.getElementById(containerId)) {
    return;
  }

  let rootElement = document.querySelector(application.rootElement);
  let modalContainerElement = document.createElement('div');
  modalContainerElement.id = containerId;
  rootElement.appendChild(modalContainerElement);
}

export default {
  initialize,
};
