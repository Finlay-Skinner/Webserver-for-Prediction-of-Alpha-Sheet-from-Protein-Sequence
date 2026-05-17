const request = require("supertest");
const { expect } = require("chai");

process.env.NODE_ENV = "test";
const app = require("../index");

//Window lengths supported by backend
const WINDOW_LENGTHS = [5, 7, 9];

//Thresholds produced by frontend determineThreshold()
const THRESHOLDS = {
    2: { 5: 1.1, 7: 1.1, 9: 1.2 },
    5: { 5: 0.84, 7: 0.8, 9: 0.78 },
    10: { 5: 0.59, 7: 0.56, 9: 0.47 }
};

//Protein sequences of varying size & composition
const SEQUENCES = {
    short: "ACDEFGHIKLMNPQRSTVWY",               // 20 AA
    medium: "MSTNPKPQRKTKRNTNRRPQDVKFPGGGQIVGGV", // 35 AA
    long: "MTEITAAMVKELRESTGAGMMDCKNALSETQHEWAY" +
        "KELNEDPQLVEKILQELKNRGAFGATYDKAGKDG",     // 70+ AA
    repetitive: "AAAAAKKKKKAAAAAKKKKKAAAAA",
    glycineRich: "GGGGGGGGGGGGGGGGGGGGGGGGGG"
};

//Test backend is actually running
describe("GET /", () => {
    it("should confirm backend is running", async () => {
        const res = await request(app).get("/");
        expect(res.status).to.equal(200);
        expect(res.text).to.equal("Backend is running");
    });
});

//Test the sequences against every combination of window length and threshold
describe("POST /predict — parameter sweep", () => {

    Object.entries(SEQUENCES).forEach(([seqName, sequence]) => {

        describe(`Sequence: ${seqName} (len=${sequence.length})`, () => {

            Object.entries(THRESHOLDS).forEach(([thresholdMode, mapping]) => {

                WINDOW_LENGTHS.forEach(windowLength => {

                    const threshold = mapping[windowLength];

                    // Skip invalid combinations (sequence shorter than window)
                    if (sequence.length < windowLength) return;

                    it(`should return valid prediction (window=${windowLength}, thresholdMode=${thresholdMode})`, async () => {

                        const res = await request(app)
                            .post("/predict")
                            .send({ sequence, windowLength, threshold });

                        expect(res.status).to.equal(200);
                        expect(res.body).to.have.keys([
                            "sequence",
                            "highlightedAreas",
                            "startingWindow",
                            "startingPropensity",
                            "finalPropensities"
                        ]);

                        const body = res.body;

                        // Sequence integrity
                        expect(body.sequence.join("")).to.equal(sequence.toUpperCase());

                        // Sliding window count check
                        const expectedWindows = sequence.length - windowLength + 1;
                        expect(body.finalPropensities.length).to.equal(expectedWindows);

                        // Starting window length check
                        expect(body.startingWindow.length).to.equal(windowLength);

                        // Propensities must be numbers
                        body.finalPropensities.forEach(p => {
                            expect(p).to.be.a("number");
                        });

                        // Highlighted indices must be within bounds
                        body.highlightedAreas.forEach(i => {
                            expect(i).to.be.at.least(0);
                            expect(i).to.be.below(sequence.length);
                        });
                    });

                });
            });
        });
    });
});

//Test the prediction algorithm against edge cases being entered
describe("POST /predict — edge cases", () => {

    it("handles lowercase sequences", async () => {
        const res = await request(app)
            .post("/predict")
            .send({
                sequence: "acdefghik",
                windowLength: 5,
                threshold: 0.5
            });

        expect(res.status).to.equal(200);
        expect(res.body.sequence.join("")).to.equal("ACDEFGHIK");
    });

    it("handles window length equal to sequence length", async () => {
        const seq = "ACDEFGHIK";
        const res = await request(app)
            .post("/predict")
            .send({
                sequence: seq,
                windowLength: seq.length,
                threshold: 0
            });

        expect(res.body.finalPropensities.length).to.equal(1);
    });

});

//Test the shift window algorithm functions as intended
describe("POST /shiftWindow", () => {

    const sequence = SEQUENCES.medium;
    const windowLength = 7;
    const threshold = THRESHOLDS[5][7];

    it("shifts window right", async () => {
        const res = await request(app)
            .post("/shiftWindow")
            .send({
                direction: "right",
                currentWindow: [0, 1, 2, 3, 4, 5, 6],
                sequence,
                windowLength,
                threshold
            });

        expect(res.status).to.equal(200);
        expect(res.body.newWindow[0]).to.equal(1);
        expect(res.body.newPropensity).to.be.a("number");
    });

    it("shifts window left", async () => {
        const res = await request(app)
            .post("/shiftWindow")
            .send({
                direction: "left",
                currentWindow: [5, 6, 7, 8, 9, 10, 11],
                sequence,
                windowLength,
                threshold
            });

        expect(res.status).to.equal(200);
        expect(res.body.newWindow[0]).to.equal(4);
    });

    it("does not shift left past boundary", async () => {
        const res = await request(app)
            .post("/shiftWindow")
            .send({
                direction: "left",
                currentWindow: [0, 1, 2, 3, 4, 5, 6],
                sequence,
                windowLength,
                threshold
            });

        expect(res.body.newWindow[0]).to.equal(0);
    });

    it("does not shift right past boundary", async () => {
        const lastStart = sequence.length - windowLength;
        const lastWindow = Array.from({ length: windowLength }, (_, i) => i + lastStart);

        const res = await request(app)
            .post("/shiftWindow")
            .send({
                direction: "right",
                currentWindow: lastWindow,
                sequence,
                windowLength,
                threshold
            });

        expect(res.body.newWindow[0]).to.equal(lastStart);
    });

});

//Generates and analyses 10 random sequence
describe("Random sequence testing", () => {

    const AA = "ACDEFGHIKLMNPQRSTVWY";

    function randomSeq(len) {
        return Array.from({ length: len },
            () => AA[Math.floor(Math.random() * AA.length)]
        ).join("");
    }

    for (let i = 0; i < 10; i++) {
        it(`random sequence test #${i + 1}`, async () => {

            const seq = randomSeq(50);

            const res = await request(app)
                .post("/predict")
                .send({
                    sequence: seq,
                    windowLength: 7,
                    threshold: 0.5
                });

            expect(res.status).to.equal(200);
            expect(res.body.finalPropensities).to.be.an("array");
        });
    }

});