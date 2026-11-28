I have an AWS Accoount

My use-case is this - I want to upload a file that contains Policy information of an insurance comopany to an S3 bucket and then trigger a Lambda function whenever a new file is uploaded. I also want to process the file in the Lambda function and store the results in a DynamoDB table.  When the file is uploaded, I want to have the Lamda function to automaically trigger (purpose of Lamda function to be determined).

Content of file:  Policy information at a Policy Grain.








