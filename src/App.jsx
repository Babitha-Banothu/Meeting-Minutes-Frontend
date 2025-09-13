import React, { useState, useRef } from "react";
import Character from "./Character";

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
  Card,
  CardHeader,
  CardBody,
  Alert,
  AlertIcon,
  extendTheme,
  useToast,
} from "@chakra-ui/react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

// Motion wrappers
const MotionBox = motion(Box);
const MotionCard = motion(Card);

// Theme with gradient background
const theme = extendTheme({
  styles: {
    global: {
      body: {
        bgGradient: "linear(to-r, blue.50, purple.50)",
        bgAttachment: "fixed",
      },
    },
  },
});

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Ref for file input (to clear it on reset or trigger on new upload)
  const fileInputRef = useRef();
  const toast = useToast();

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

      // 🎉 Success toast when summary is ready
      toast({
        title: "Summary ready! 🎉",
        description: "Your meeting minutes have been generated.",
        status: "success",
        duration: 4000,
        isClosable: true,
        position: "top-right",
      });
    } catch (err) {
      console.error(err);
      toast({
        title: "Upload failed ❌",
        description: "Check backend or API key and try again.",
        status: "error",
        duration: 4000,
        isClosable: true,
        position: "top-right",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // Clear the file input
    }
  };

  return (
    <ChakraProvider theme={theme}>
      <MotionBox
        p={8}
        maxW="900px"
        mx="auto"
        mt={12}
        bgGradient="linear(to-br, whiteAlpha.900, blue.100)"
        shadow="2xl"
        borderRadius="2xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Heading mb={6} textAlign="center" color="blue.700">
          📑 Meeting Minutes Agent
        </Heading>

        <VStack spacing={4}>
          <Input
            type="file"
            ref={fileInputRef}
            bg="white"
            p={2}
            borderRadius="md"
            border="1px solid"
            borderColor="gray.300"
            onChange={handleFileChange}
          />
          <Button colorScheme="blue" onClick={handleUpload} isLoading={loading}>
            Summarize Transcript
          </Button>
        </VStack>

        {loading && (
          <Box mt={6} textAlign="center">
            <Spinner size="xl" />
            <Text mt={2} color="gray.600">
              Analyzing transcript...
            </Text>
          </Box>
        )}

        {result && (
          <MotionBox
            mt={8}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {result.error && (
              <Alert status="error" borderRadius="md" mb={4}>
                <AlertIcon />
                {result.error}
              </Alert>
            )}

            {result.summary && (
              <MotionCard
                mb={6}
                shadow="lg"
                borderRadius="lg"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
              >
                <CardHeader bg="blue.100" borderBottom="1px solid" borderColor="blue.200">
                  <Heading size="md">Summary</Heading>
                </CardHeader>
                <CardBody>
                  <Text>{result.summary}</Text>
                </CardBody>
              </MotionCard>
            )}

            {result.decisions && result.decisions.length > 0 && (
              <MotionCard
                mb={6}
                shadow="lg"
                borderRadius="lg"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <CardHeader bg="green.100" borderBottom="1px solid" borderColor="green.200">
                  <Heading size="md">Decisions</Heading>
                </CardHeader>
                <CardBody>
                  <List spacing={2}>
                    {result.decisions.map((d, i) => (
                      <ListItem key={i}>✅ {d}</ListItem>
                    ))}
                  </List>
                </CardBody>
              </MotionCard>
            )}

            {result.action_items && result.action_items.length > 0 && (
              <MotionCard
                mb={6}
                shadow="lg"
                borderRadius="lg"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                <CardHeader bg="yellow.100" borderBottom="1px solid" borderColor="yellow.200">
                  <Heading size="md">Action Items</Heading>
                </CardHeader>
                <CardBody>
                  <List spacing={2}>
                    {result.action_items.map((a, i) => (
                      <ListItem key={i}>
                        📝 <b>{a.owner}</b>: {a.task}{" "}
                        {a.due && <i>(Due: {a.due})</i>}
                      </ListItem>
                    ))}
                  </List>
                </CardBody>
              </MotionCard>
            )}

            {/* 🔴 Reset & New Upload Buttons with Toast */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              style={{ display: "flex", gap: "12px", marginTop: "16px" }}
            >
              <Button
                colorScheme="red"
                leftIcon={<span style={{ fontSize: "18px" }}>🔄</span>}
                borderRadius="full"
                px={6}
                size="md"
                onClick={() => {
                  handleReset();
                  toast({
                    title: "Summary cleared!",
                    description: "Your data has been reset successfully.",
                    status: "info",
                    duration: 3000,
                    isClosable: true,
                    position: "bottom-right",
                  });
                }}
              >
                Reset
              </Button>

              <Button
                colorScheme="green"
                leftIcon={<span style={{ fontSize: "18px" }}>📂</span>}
                borderRadius="full"
                px={6}
                size="md"
                onClick={() => {
                  handleReset();
                  toast({
                    title: "Ready for a new upload!",
                    description: "Please choose your next transcript.",
                    status: "success",
                    duration: 3000,
                    isClosable: true,
                    position: "bottom-right",
                  });
                  if (fileInputRef.current) {
                    fileInputRef.current.click();
                  }
                }}
              >
                New Upload
              </Button>
            </motion.div>
          </MotionBox>
        )}
      </MotionBox>

      {/* 👶 Character fades out when summary appears */}
      <AnimatePresence>
        {!result && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <Character />
          </motion.div>
        )}
      </AnimatePresence>
    </ChakraProvider>
  );
}

export default App;
