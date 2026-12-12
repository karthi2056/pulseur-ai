import groq from "groq";

const client = groq.client({ projectId: "your-project-id", dataset: "your-dataset" });



const response = await ai.models.embedContent({
    model:"groq-embedding-1",
    contents: text,

    config:{
        taskType: taskType
    }
});
return response.data[0].values;
};

const response = await ai.models.genrateContent({
    model:"groq",
    contents:
    Answer using only the following document clientInformation,
    Document:
    ${context}
    Question:
    ${question}
    If the answer is not available,
    say "Answer not found i the uploading document",
});

return response.text;
};
