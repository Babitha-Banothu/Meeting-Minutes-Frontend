import React, { useState } from "react";
import {
  ChakraProvider,
  Box,
  Button,
  Input,
  VStack,
  Text,
  List,
  ListItem,
  Heading,
  Spinner,
} from "@chakra-ui/react";
import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      const res = await axios.post("http://127.0.0.1:8000/summarize", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Upload failed. Check backend or API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ChakraProvider>
      <Box p={8} maxW="700px" mx="auto">
        <Heading mb={4}>Meeting Minutes Agent</Heading>
        <Input type="file" onChange={handleFileChange} mb={3} />
        <Button colorScheme="blue" onClick={handleUpload} isLoading={loading}>
          Summarize
        </Button>

        {loading && (
          <Box mt={4} textAlign="center">
            <Spinner size="xl" />
            <Text>Analyzing transcript...</Text>
          </Box>
        )}

        {result && (
          <Box mt={6} p={4} borderWidth="1px" borderRadius="lg">
            <Heading size="md">Summary</Heading>
            <Text mt={2}>{result.summary || result.raw || result.error}</Text>

            <Heading size="md" mt={4}>Decisions</Heading>
            <List spacing={2} mt={2}>
              {result.decisions?.map((d, i) => (
                <ListItem key={i}>- {d}</ListItem>
              ))}
            </List>

            <Heading size="md" mt={4}>Action Items</Heading>
            <List spacing={2} mt={2}>
              {result.action_items?.map((a, i) => (
                <ListItem key={i}>
                  {a.owner}: {a.task} (Due: {a.due})
                </ListItem>
              ))}
            </List>
          </Box>
        )}
      </Box>
    </ChakraProvider>
  );
}

export default App;
