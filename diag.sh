#!/bin/bash
npx prisma generate &> prisma_output_v3.txt
echo $? > prisma_exit_code.txt
