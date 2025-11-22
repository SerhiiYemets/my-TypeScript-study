type Callback = (status: string) => void;

function sendDoneStatus(callback: Callback): void {
  callback("done");
}
