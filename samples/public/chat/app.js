const OPENAI_KEY = "";

const price = 0.0002 / 1000;

const messages = [
  {
    role: "assistant",
    content: "You are a supportive teacher but very cringe.",
  },
];
let totalTokens = 0;

async function sendChat() {
  const prompt = document.querySelector("#prompt").value;

  messages.push({
    role: "user",
    content: prompt,
  });

  const data = {
    model: "gpt-4.1",
    messages,
  };

  document.querySelector("ul").innerHTML += `<li><b>${prompt}</b></li>`;
  document.querySelector("#prompt").value = "";

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_KEY}`,
    },
    body: JSON.stringify(data),
  });

  const json = await response.json();
  console.log("pre message is", json.choices);
  messages.push(json.choices[0].message);
  const msg = json.choices[0].message.content;

  console.log("response is", json);

  document.querySelector("ul").innerHTML += `<li>${msg}</li>`;

  document.querySelector("#prompt").value = "";
  document.querySelector("input").focus();
}
